"""Backend tests for Actudent landing API: demo-requests CRUD + regression on /api/."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
# Fallback to frontend .env file directly since this is a test process
if not BASE_URL:
    env_file = "/app/frontend/.env"
    if os.path.exists(env_file):
        with open(env_file) as f:
            for line in f:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    BASE_URL = line.split("=", 1)[1].strip().rstrip("/")
                    break

API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ------- Regression: existing GET /api/ ---------

def test_root_hello_world(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    assert r.json() == {"message": "Hello World"}


# ------- Demo request: success path ---------

def test_create_demo_request_valid(session):
    unique = uuid.uuid4().hex[:8]
    payload = {
        "name": f"TEST_User_{unique}",
        "email": f"test_{unique}@example.com",
        "school": f"TEST_School_{unique}",
        "role": "Principal",
        "students": "100-500",
        "message": "Please demo us",
        "locale": "id",
    }
    r = session.post(f"{API}/demo-requests", json=payload)
    assert r.status_code == 200, f"got {r.status_code}: {r.text}"
    data = r.json()
    assert "id" in data and isinstance(data["id"], str) and len(data["id"]) > 0
    assert data["email"] == payload["email"].lower()
    assert data["school"] == payload["school"]
    assert data["name"] == payload["name"]
    assert data["locale"] == "id"
    # Persist for next test
    pytest.shared_email = data["email"]
    pytest.shared_school = data["school"]


def test_list_demo_requests_contains_new_entry(session):
    r = session.get(f"{API}/demo-requests")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    assert len(items) > 0
    # Search for previous entry
    found = any(
        it.get("email") == pytest.shared_email and it.get("school") == pytest.shared_school
        for it in items
    )
    assert found, "Newly created demo request was not returned by GET"


# ------- Demo request: validation errors ---------

def test_create_demo_request_invalid_email(session):
    r = session.post(
        f"{API}/demo-requests",
        json={"name": "X", "email": "not-an-email", "school": "S"},
    )
    assert r.status_code == 422


def test_create_demo_request_missing_required_name(session):
    r = session.post(
        f"{API}/demo-requests",
        json={"email": "ok@example.com", "school": "S"},
    )
    assert r.status_code == 422


def test_create_demo_request_missing_required_email(session):
    r = session.post(
        f"{API}/demo-requests",
        json={"name": "X", "school": "S"},
    )
    assert r.status_code == 422


def test_create_demo_request_missing_required_school(session):
    r = session.post(
        f"{API}/demo-requests",
        json={"name": "X", "email": "ok@example.com"},
    )
    assert r.status_code == 422


def test_create_demo_request_empty_name(session):
    r = session.post(
        f"{API}/demo-requests",
        json={"name": "", "email": "ok@example.com", "school": "S"},
    )
    assert r.status_code == 422


# ------- Optional fields default behavior ---------

def test_create_demo_request_minimal_fields(session):
    unique = uuid.uuid4().hex[:8]
    payload = {
        "name": f"TEST_Min_{unique}",
        "email": f"min_{unique}@example.com",
        "school": f"TEST_MinSchool_{unique}",
    }
    r = session.post(f"{API}/demo-requests", json=payload)
    assert r.status_code == 200
    data = r.json()
    assert data["locale"] == "id"  # default
    assert data["role"] is None
    assert data["students"] is None
    assert data["message"] is None

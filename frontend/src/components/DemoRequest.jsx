import React, { useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";
import { ArrowRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const initial = {
  name: "",
  email: "",
  school: "",
  role: "",
  students: "",
  message: "",
};

const DemoRequest = () => {
  const { t, lang } = useLang();
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState({ state: "idle", error: "" });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setStatus({ state: "loading", error: "" });
    try {
      await axios.post(`${API}/demo-requests`, {
        ...form,
        locale: lang,
      });
      setStatus({ state: "success", error: "" });
      setForm(initial);
    } catch (err) {
      const msg =
        err?.response?.data?.detail?.[0]?.msg ||
        err?.response?.data?.detail ||
        t.demo.error;
      setStatus({ state: "error", error: String(msg) });
    }
  };

  return (
    <section
      id="demo"
      data-testid="demo-section"
      className="relative py-24 sm:py-32 bg-slate-50 border-t border-slate-200/60"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600">
            {t.demo.label}
          </div>
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tighter font-medium text-slate-900">
            {t.demo.title}
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed max-w-md">
            {t.demo.subtitle}
          </p>

          <div className="mt-10 space-y-3 max-w-sm">
            {[
              { k: "Real-time", v: t.hero.stats[0].v },
              { k: "Student-centric", v: t.hero.stats[1].v },
              { k: "Proactive", v: t.hero.stats[2].v },
            ].map((s, i) => (
              <div
                key={i}
                className="flex items-start gap-3 p-3 rounded-2xl bg-white border border-slate-200"
              >
                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-brand-500" />
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-600">
                    {s.k}
                  </div>
                  <div className="text-sm text-slate-700 mt-0.5">{s.v}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.18)]">
            <AnimatePresence mode="wait">
              {status.state === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="text-center py-10"
                  data-testid="demo-success"
                >
                  <div className="mx-auto w-14 h-14 rounded-full bg-emerald-50 border border-emerald-100 grid place-items-center">
                    <CheckCircle2 className="w-7 h-7 text-emerald-600" />
                  </div>
                  <h3 className="mt-5 font-heading text-2xl tracking-tight font-medium text-slate-900">
                    {t.demo.success_title}
                  </h3>
                  <p className="mt-2 text-slate-500 leading-relaxed max-w-sm mx-auto">
                    {t.demo.success_body}
                  </p>
                  <button
                    data-testid="demo-reset-button"
                    onClick={() => setStatus({ state: "idle", error: "" })}
                    className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-200 hover:border-slate-300 text-sm text-slate-700"
                  >
                    {lang === "id" ? "Kirim lagi" : "Send another"}
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  onSubmit={submit}
                  data-testid="demo-form"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                >
                  <Field
                    label={t.demo.name}
                    name="name"
                    value={form.name}
                    onChange={update("name")}
                    required
                  />
                  <Field
                    label={t.demo.email}
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    required
                  />
                  <Field
                    className="sm:col-span-2"
                    label={t.demo.school}
                    name="school"
                    value={form.school}
                    onChange={update("school")}
                    required
                  />
                  <Field
                    label={t.demo.role}
                    name="role"
                    value={form.role}
                    onChange={update("role")}
                    placeholder={t.demo.role_placeholder}
                  />
                  <SelectField
                    label={t.demo.students}
                    name="students"
                    value={form.students}
                    onChange={update("students")}
                    options={t.demo.students_options}
                  />
                  <div className="sm:col-span-2">
                    <Label htmlFor="message">{t.demo.message}</Label>
                    <textarea
                      data-testid="demo-input-message"
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={update("message")}
                      rows={3}
                      className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white transition resize-none"
                    />
                  </div>

                  {status.state === "error" && (
                    <div
                      data-testid="demo-error"
                      className="sm:col-span-2 flex items-start gap-2 px-4 py-3 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm"
                    >
                      <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{status.error || t.demo.error}</span>
                    </div>
                  )}

                  <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-1">
                    <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                      {t.demo.privacy}
                    </p>
                    <button
                      type="submit"
                      data-testid="demo-submit-button"
                      disabled={status.state === "loading"}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-500 hover:bg-brand-600 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-medium transition shadow-[0_8px_24px_-12px_rgba(0,88,190,0.6)]"
                    >
                      {status.state === "loading" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          {t.demo.submitting}
                        </>
                      ) : (
                        <>
                          {t.demo.submit}
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const Label = ({ children, htmlFor }) => (
  <label
    htmlFor={htmlFor}
    className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500"
  >
    {children}
  </label>
);

const Field = ({
  label,
  name,
  type = "text",
  value,
  onChange,
  required,
  placeholder,
  className = "",
}) => (
  <div className={className}>
    <Label htmlFor={name}>{label}</Label>
    <input
      data-testid={`demo-input-${name}`}
      id={name}
      name={name}
      type={type}
      required={required}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-400 focus:bg-white transition"
    />
  </div>
);

const SelectField = ({ label, name, value, onChange, options }) => (
  <div>
    <Label htmlFor={name}>{label}</Label>
    <select
      data-testid={`demo-input-${name}`}
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      className="mt-1.5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:outline-none focus:border-slate-400 focus:bg-white transition"
    >
      <option value="">—</option>
      {options.map((o, i) => (
        <option key={i} value={o}>
          {o}
        </option>
      ))}
    </select>
  </div>
);

export default DemoRequest;

import React, { useEffect, useState } from "react";
import { useLang } from "../i18n/LanguageContext";
import { Languages } from "lucide-react";

const Header = () => {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-white/80 border-b border-slate-200/70"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between">
        <a
          href="#top"
          data-testid="logo-link"
          className="flex items-center gap-2 group"
        >
          <span className="w-7 h-7 rounded-lg bg-slate-900 grid place-items-center">
            <span className="w-2 h-2 rounded-full bg-blue-400 group-hover:scale-125 transition" />
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight text-slate-900">
            Actudent
          </span>
          <span className="ml-1 hidden sm:inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
            v3 · SMDB
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-600">
          <a
            href="#flow"
            data-testid="nav-flow"
            className="hover:text-slate-900 transition"
          >
            {t.nav.flow}
          </a>
          <a
            href="#smdb"
            data-testid="nav-methodology"
            className="hover:text-slate-900 transition"
          >
            {t.nav.methodology}
          </a>
          <a
            href="#features"
            data-testid="nav-features"
            className="hover:text-slate-900 transition"
          >
            {t.nav.features}
          </a>
          <a
            href="#benefits"
            data-testid="nav-benefits"
            className="hover:text-slate-900 transition"
          >
            {t.nav.benefits}
          </a>
          <a
            href="#pricing"
            data-testid="nav-pricing"
            className="hover:text-slate-900 transition"
          >
            {t.nav.pricing}
          </a>
          <a
            href="#faq"
            data-testid="nav-faq"
            className="hover:text-slate-900 transition"
          >
            {t.nav.faq}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div
            data-testid="lang-toggle"
            className="hidden sm:flex items-center gap-1 rounded-full border border-slate-200 bg-white/70 backdrop-blur p-0.5 text-xs font-medium"
          >
            <button
              data-testid="lang-toggle-id-button"
              onClick={() => setLang("id")}
              className={`px-3 py-1 rounded-full transition ${
                lang === "id"
                  ? "bg-slate-900 text-white"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              ID
            </button>
            <button
              data-testid="lang-toggle-en-button"
              onClick={() => setLang("en")}
              className={`px-3 py-1 rounded-full transition ${
                lang === "en"
                  ? "bg-slate-900 text-white"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              EN
            </button>
          </div>

          <button
            data-testid="header-mobile-lang-button"
            onClick={() => setLang(lang === "id" ? "en" : "id")}
            className="sm:hidden p-2 rounded-full border border-slate-200 bg-white/70"
            aria-label="Toggle language"
          >
            <Languages className="w-4 h-4 text-slate-700" />
          </button>

          <a
            href="#demo"
            data-testid="header-cta-button"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium transition"
          >
            {t.nav.cta}
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;

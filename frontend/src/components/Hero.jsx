import React from "react";
import { motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";
import { ArrowRight, Activity } from "lucide-react";

const Hero = () => {
  const { t } = useLang();

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative pt-32 sm:pt-40 pb-20 sm:pb-28 overflow-hidden bg-white"
    >
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-slate mask-radial-fade pointer-events-none" />

      {/* Faint orbit ring */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-slate-100 pointer-events-none" />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[1100px] rounded-full border border-slate-100/70 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white/80 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-600">
            {t.hero.label}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="mt-8 font-heading text-5xl sm:text-6xl lg:text-7xl tracking-tighter font-medium leading-[1.02] text-slate-900"
        >
          {t.hero.title_a}
          <br />
          <span className="text-brand-500">{t.hero.title_b}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-7 max-w-2xl mx-auto text-base sm:text-lg text-slate-500 leading-relaxed"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <a
            href="#smdb"
            data-testid="hero-primary-cta"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium transition shadow-[0_8px_24px_-12px_rgba(0,88,190,0.6)]"
          >
            {t.hero.primary}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
          </a>
          <a
            href="#flow"
            data-testid="hero-secondary-cta"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-200 hover:border-slate-300 bg-white text-slate-700 text-sm font-medium transition"
          >
            <Activity className="w-4 h-4 text-brand-600" />
            {t.hero.secondary}
          </a>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 max-w-3xl mx-auto border-t border-slate-200"
        >
          {t.hero.stats.map((s, i) => (
            <div
              key={i}
              data-testid={`hero-stat-${i}`}
              className={`py-6 px-4 text-left sm:text-center ${
                i !== 0 ? "sm:border-l border-slate-200" : ""
              }`}
            >
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-brand-600">
                {s.k}
              </div>
              <div className="mt-2 text-sm text-slate-700 font-medium">
                {s.v}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

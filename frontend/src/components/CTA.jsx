import React from "react";
import { motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";
import { ArrowRight, FileText } from "lucide-react";

const CTA = () => {
  const { t } = useLang();
  return (
    <section
      id="cta"
      data-testid="cta-section"
      className="relative py-28 sm:py-40 bg-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-slate mask-radial-fade pointer-events-none" />
      <div className="relative max-w-5xl mx-auto px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200 bg-white/80">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-600">
            {t.cta.label}
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-8 font-heading text-4xl sm:text-5xl lg:text-6xl tracking-tighter font-medium leading-[1.05] text-slate-900"
        >
          {t.cta.title}
        </motion.h2>

        <p className="mt-6 max-w-xl mx-auto text-slate-500 leading-relaxed">
          {t.cta.subtitle}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="#demo"
            data-testid="cta-primary-button"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium transition shadow-[0_8px_24px_-12px_rgba(0,88,190,0.6)]"
          >
            {t.cta.primary}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition" />
          </a>
          <a
            href="#smdb"
            data-testid="cta-secondary-button"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-200 hover:border-slate-300 text-slate-700 text-sm font-medium transition"
          >
            <FileText className="w-4 h-4 text-brand-600" />
            {t.cta.secondary}
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;

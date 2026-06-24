import React from "react";
import { motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";
import { Eye, Zap, ArrowUpRight } from "lucide-react";

const Benefits = () => {
  const { t } = useLang();
  return (
    <section
      id="benefits"
      data-testid="benefits-section"
      className="relative py-24 sm:py-32 bg-slate-50 border-y border-slate-200/60"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600">
            {t.benefits.label}
          </div>
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tighter font-medium text-slate-900">
            {t.benefits.title}
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6 lg:gap-8">
          <BenefitCard
            data-testid="benefit-transparency"
            Icon={Eye}
            tone="blue"
            title={t.benefits.transparency.title}
            body={t.benefits.transparency.body}
          />
          <BenefitCard
            data-testid="benefit-proactivity"
            Icon={Zap}
            tone="amber"
            title={t.benefits.proactivity.title}
            body={t.benefits.proactivity.body}
          />
        </div>
      </div>
    </section>
  );
};

const BenefitCard = ({ Icon, title, body, tone = "blue", ...rest }) => {
  const isAmber = tone === "amber";
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="group relative overflow-hidden rounded-3xl bg-white border border-slate-200 p-8 sm:p-10 hover:-translate-y-0.5 transition-all hover:shadow-[0_10px_40px_-20px_rgba(15,23,42,0.15)]"
      {...rest}
    >
      <div
        className={`absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-50 ${
          isAmber ? "bg-amber-100" : "bg-brand-100"
        }`}
      />
      <div className="relative">
        <div
          className={`w-12 h-12 rounded-2xl grid place-items-center ${
            isAmber
              ? "bg-amber-100 text-amber-600"
              : "bg-brand-100 text-brand-600"
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
        <h3 className="mt-6 font-heading text-2xl sm:text-3xl tracking-tight font-medium text-slate-900">
          {title}
        </h3>
        <p className="mt-3 text-slate-500 leading-relaxed max-w-md">{body}</p>

        <div className="mt-8 flex items-center gap-2 text-sm font-medium text-slate-700 group-hover:text-slate-900 transition">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
            {isAmber ? "Proactive · Live" : "Transparent · Now"}
          </span>
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
        </div>
      </div>
    </motion.div>
  );
};

export default Benefits;

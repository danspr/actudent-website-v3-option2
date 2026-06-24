import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";
import { Check, Star, Server, Cloud } from "lucide-react";

const modeIcons = { self: Server, cloud: Cloud };

const Pricing = () => {
  const { t } = useLang();
  const [mode, setMode] = useState("self");
  const activeMode = t.pricing.modes.find((m) => m.id === mode);
  const tiers = t.pricing[mode].tiers;

  return (
    <section
      id="pricing"
      data-testid="pricing-section"
      className="relative py-24 sm:py-32 bg-slate-50 border-y border-slate-200/60"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600">
            {t.pricing.label}
          </div>
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tighter font-medium text-slate-900">
            {t.pricing.title}
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">
            {t.pricing.subtitle}
          </p>
        </div>

        {/* Mode toggle */}
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div
            data-testid="pricing-mode-toggle"
            className="inline-flex items-center gap-1 p-1 rounded-full border border-slate-200 bg-white"
          >
            {t.pricing.modes.map((m) => {
              const Icon = modeIcons[m.id];
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  data-testid={`pricing-mode-${m.id}`}
                  onClick={() => setMode(m.id)}
                  className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition ${
                    active
                      ? "bg-brand-500 text-white shadow-[0_8px_24px_-12px_rgba(0,88,190,0.6)]"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {m.label}
                </button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={mode}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="text-sm text-slate-500 max-w-md"
              data-testid="pricing-mode-desc"
            >
              {activeMode.desc}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Tiers */}
        <AnimatePresence mode="wait">
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3 }}
            className="mt-10 grid md:grid-cols-2 gap-5 lg:gap-6"
          >
            {tiers.map((tier, i) => (
              <PricingCard key={`${mode}-${i}`} tier={tier} index={i} mode={mode} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};


const PricingCard = ({ tier, index, mode }) => (
  <motion.div
    data-testid={`pricing-tier-${mode}-${index}`}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.45, delay: index * 0.08 }}
    className={`relative rounded-3xl border p-8 flex flex-col ${
      tier.featured
        ? "bg-brand-600 text-white border-brand-600 shadow-[0_25px_60px_-30px_rgba(0,71,158,0.55)]"
        : "bg-white border-slate-200"
    }`}
  >
    {tier.badge && (
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-mono uppercase tracking-[0.18em]">
        <Star className="w-3 h-3 fill-current" />
        {tier.badge}
      </div>
    )}

    <div
      className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
        tier.featured ? "text-white/90" : "text-slate-500"
      }`}
    >
      {tier.name}
    </div>
    <p
      className={`mt-3 text-sm leading-relaxed ${
        tier.featured ? "text-white/95" : "text-slate-500"
      }`}
    >
      {tier.desc}
    </p>

    <div className="mt-6 flex items-baseline gap-2 flex-wrap">
      <span
        className={`font-heading text-4xl sm:text-5xl tracking-tighter font-medium ${
          tier.featured ? "text-white" : "text-slate-900"
        }`}
      >
        {tier.price}
      </span>
      {tier.priceNote && (
        <span
          className={`text-xs ${
            tier.featured ? "text-white/75" : "text-slate-500"
          }`}
        >
          {tier.priceNote}
        </span>
      )}
    </div>

    <ul className="mt-7 space-y-3 flex-1">
      {tier.features.map((f, j) => (
        <li key={j} className="flex items-start gap-2.5 text-sm">
          <Check
            className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
              tier.featured ? "text-white" : "text-brand-600"
            }`}
          />
          <span className={tier.featured ? "text-white/95" : "text-slate-700"}>
            {f}
          </span>
        </li>
      ))}
    </ul>

    <a
      href={tier.ctaHref || "#demo"}
      data-testid={`pricing-cta-${mode}-${index}`}
      className={`mt-8 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition ${
        tier.featured
          ? "bg-white text-brand-700 hover:bg-brand-50"
          : "bg-brand-500 text-white hover:bg-brand-600"
      }`}
    >
      {tier.cta}
    </a>
  </motion.div>
);

export default Pricing;

import React from "react";
import { motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";
import { Check, Star } from "lucide-react";

const Pricing = () => {
  const { t } = useLang();
  return (
    <section
      id="pricing"
      data-testid="pricing-section"
      className="relative py-24 sm:py-32 bg-slate-50 border-y border-slate-200/60"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-blue-600">
            {t.pricing.label}
          </div>
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tighter font-medium text-slate-900">
            {t.pricing.title}
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">
            {t.pricing.subtitle}
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5 lg:gap-6">
          {t.pricing.tiers.map((tier, i) => (
            <motion.div
              key={i}
              data-testid={`pricing-tier-${i}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className={`relative rounded-3xl border p-8 flex flex-col ${
                tier.featured
                  ? "bg-slate-900 text-white border-slate-900 shadow-[0_25px_60px_-30px_rgba(15,23,42,0.45)]"
                  : "bg-white border-slate-200"
              }`}
            >
              {tier.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-600 text-white text-[10px] font-mono uppercase tracking-[0.18em]">
                  <Star className="w-3 h-3 fill-current" />
                  {tier.badge}
                </div>
              )}

              <div
                className={`font-mono text-[10px] uppercase tracking-[0.22em] ${
                  tier.featured ? "text-blue-300" : "text-slate-500"
                }`}
              >
                {tier.name}
              </div>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  tier.featured ? "text-slate-300" : "text-slate-500"
                }`}
              >
                {tier.desc}
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span
                  className={`font-heading text-4xl sm:text-5xl tracking-tighter font-medium ${
                    tier.featured ? "text-white" : "text-slate-900"
                  }`}
                >
                  {tier.price}
                </span>
                {tier.price !== "Custom" && tier.price !== "Khusus" && (
                  <span
                    className={`text-sm ${
                      tier.featured ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    {t.pricing.monthly}
                  </span>
                )}
              </div>

              <ul className="mt-7 space-y-3 flex-1">
                {tier.features.map((f, j) => (
                  <li
                    key={j}
                    className="flex items-start gap-2.5 text-sm"
                  >
                    <Check
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        tier.featured ? "text-blue-300" : "text-blue-600"
                      }`}
                    />
                    <span
                      className={
                        tier.featured ? "text-slate-200" : "text-slate-700"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#demo"
                data-testid={`pricing-cta-${i}`}
                className={`mt-8 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition ${
                  tier.featured
                    ? "bg-white text-slate-900 hover:bg-slate-100"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
              >
                {tier.cta}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;

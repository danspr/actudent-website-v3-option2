import React from "react";
import { motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";
import { Quote } from "lucide-react";

const Testimonials = () => {
  const { t } = useLang();
  return (
    <section
      id="testimonials"
      data-testid="testimonials-section"
      className="relative py-24 sm:py-32 bg-white border-t border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600">
            {t.testimonials.label}
          </div>
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tighter font-medium text-slate-900">
            {t.testimonials.title}
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-5 lg:gap-6">
          {t.testimonials.items.map((it, i) => (
            <motion.figure
              key={i}
              data-testid={`testimonial-${i}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="relative rounded-3xl bg-slate-50 border border-slate-200 p-7 sm:p-8 hover:-translate-y-0.5 transition-all hover:shadow-[0_10px_40px_-20px_rgba(15,23,42,0.15)]"
            >
              <Quote className="w-5 h-5 text-brand-600/80" />
              <blockquote className="mt-5 text-slate-800 text-base sm:text-lg leading-relaxed font-heading font-medium tracking-tight">
                “{it.quote}”
              </blockquote>
              <figcaption className="mt-7 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white border border-slate-200 grid place-items-center text-slate-700 font-mono text-xs">
                  {it.name
                    .split(" ")
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <div className="text-sm font-medium text-slate-900">
                    {it.name}
                  </div>
                  <div className="text-xs text-slate-500">{it.role}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

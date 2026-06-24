import React from "react";
import { useLang } from "../i18n/LanguageContext";

const LogosStrip = () => {
  const { t } = useLang();
  const schools = t.logos.schools;
  // duplicate for seamless marquee
  const items = [...schools, ...schools];

  return (
    <section
      data-testid="logos-strip"
      className="relative bg-white py-12 sm:py-14 border-y border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-slate-500">
          {t.logos.label}
        </div>

        <div className="relative mt-8 overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

          <div
            className="flex gap-12 sm:gap-16 whitespace-nowrap"
            style={{
              animation: "logo-marquee 32s linear infinite",
            }}
          >
            {items.map((name, i) => (
              <div
                key={i}
                data-testid={`logo-item-${i}`}
                className="flex items-center gap-3 text-slate-700"
              >
                <span className="w-7 h-7 rounded-md border border-slate-200 grid place-items-center bg-slate-50">
                  <span className="w-2 h-2 rounded-full bg-brand-500/70" />
                </span>
                <span className="font-heading text-base sm:text-lg font-medium tracking-tight">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes logo-marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};

export default LogosStrip;

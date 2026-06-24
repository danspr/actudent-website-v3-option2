import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";
import { Smartphone, MonitorPlay, Wifi, Battery, Signal } from "lucide-react";

const toneMap = {
  emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
  blue: "bg-brand-50 text-brand-700 border-brand-100",
  amber: "bg-amber-50 text-amber-700 border-amber-100",
};

const AppShowcase = () => {
  const { t } = useLang();
  const [tab, setTab] = useState("parent");

  return (
    <section
      id="showcase"
      data-testid="showcase-section"
      className="relative py-24 sm:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600">
            {t.showcase.label}
          </div>
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tighter font-medium text-slate-900">
            {t.showcase.title}
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">
            {t.showcase.subtitle}
          </p>
        </div>

        {/* Tabs */}
        <div
          data-testid="showcase-tabs"
          className="mt-10 inline-flex items-center gap-1 p-1 rounded-full border border-slate-200 bg-white"
        >
          {t.showcase.tabs.map((tb) => (
            <button
              key={tb.id}
              data-testid={`showcase-tab-${tb.id}`}
              onClick={() => setTab(tb.id)}
              className={`relative px-4 py-2 rounded-full text-sm font-medium transition ${
                tab === tb.id
                  ? "bg-brand-500 text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tb.id === "parent" ? (
                <Smartphone className="inline-block w-3.5 h-3.5 mr-1.5 -mt-0.5" />
              ) : (
                <MonitorPlay className="inline-block w-3.5 h-3.5 mr-1.5 -mt-0.5" />
              )}
              {tb.label}
            </button>
          ))}
        </div>

        <div className="mt-12 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              {tab === "parent" ? (
                <motion.div
                  key="parent-text"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-heading text-2xl sm:text-3xl tracking-tight font-medium text-slate-900">
                    {t.showcase.parent.title}
                  </h3>
                  <p className="mt-3 text-slate-500 leading-relaxed max-w-md">
                    {t.showcase.parent.sub}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="teacher-text"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="font-heading text-2xl sm:text-3xl tracking-tight font-medium text-slate-900">
                    {t.showcase.teacher.title}
                  </h3>
                  <p className="mt-3 text-slate-500 leading-relaxed max-w-md">
                    {t.showcase.teacher.sub}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <AnimatePresence mode="wait">
              {tab === "parent" ? (
                <motion.div
                  key="parent-vis"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                  data-testid="showcase-parent-mockup"
                >
                  <ParentMockup t={t} />
                </motion.div>
              ) : (
                <motion.div
                  key="teacher-vis"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="relative"
                  data-testid="showcase-teacher-mockup"
                >
                  <TeacherMockup t={t} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const ParentMockup = ({ t }) => (
  <div className="relative mx-auto w-full max-w-[360px] aspect-[9/19] rounded-[42px] border border-slate-300 bg-slate-900 p-2 shadow-[0_30px_80px_-30px_rgba(15,23,42,0.4)]">
    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-6 rounded-full bg-slate-900 z-20" />
    <div className="relative h-full w-full rounded-[34px] bg-white overflow-hidden flex flex-col">
      <div className="flex items-center justify-between px-6 pt-4 pb-2 text-[10px] font-mono text-slate-500">
        <span>9:41</span>
        <div className="flex items-center gap-1">
          <Signal className="w-3 h-3" />
          <Wifi className="w-3 h-3" />
          <Battery className="w-3.5 h-3.5" />
        </div>
      </div>
      <div className="px-5 pt-6 pb-3">
        <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">
          Actudent · Parent
        </div>
        <div className="mt-1 font-heading text-xl font-semibold text-slate-900">
          {t.showcase.parent.title}
        </div>
      </div>
      <div className="flex-1 px-5 space-y-2 overflow-hidden">
        {t.showcase.parent.items.map((it, i) => (
          <div
            key={i}
            className="flex items-start gap-3 p-3 rounded-2xl border border-slate-200 bg-white"
          >
            <span
              className={`w-2 h-2 mt-2 rounded-full ${
                it.tone === "emerald"
                  ? "bg-emerald-500"
                  : it.tone === "amber"
                  ? "bg-amber-500"
                  : "bg-brand-500"
              }`}
            />
            <div className="flex-1">
              <div className="text-[13px] font-medium text-slate-900">
                {it.title}
              </div>
              <div className="text-[10px] text-slate-500">{it.meta}</div>
            </div>
            <span
              className={`text-[10px] px-2 py-0.5 rounded-full border font-medium ${toneMap[it.tone]}`}
            >
              {it.value}
            </span>
          </div>
        ))}
      </div>
      <div className="h-16 border-t border-slate-100 flex items-center justify-around px-6 mt-2">
        <span className="w-8 h-1 rounded-full bg-slate-900" />
        <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
        <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
        <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
      </div>
    </div>
  </div>
);

const TeacherMockup = ({ t }) => (
  <div className="rounded-3xl border border-slate-200 bg-white shadow-[0_30px_80px_-40px_rgba(15,23,42,0.25)] overflow-hidden">
    <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200 bg-slate-50">
      <div className="flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-300" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
          actudent / teacher / class-5b
        </span>
      </div>
      <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-700 font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        LIVE
      </span>
    </div>
    <div className="p-5">
      <div className="font-heading text-lg font-medium text-slate-900">
        {t.showcase.teacher.title}
      </div>
      <table className="mt-4 w-full text-sm">
        <thead>
          <tr className="text-left font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
            {t.showcase.teacher.cols.map((c, i) => (
              <th key={i} className="py-2 font-normal">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.showcase.teacher.rows.map((row, i) => {
            const sig = row[3];
            const badge =
              sig === "ok"
                ? "bg-emerald-50 text-emerald-700 border-emerald-100"
                : sig === "watch"
                ? "bg-amber-50 text-amber-700 border-amber-100"
                : "bg-rose-50 text-rose-700 border-rose-100";
            return (
              <tr
                key={i}
                className="border-t border-slate-100 hover:bg-slate-50/60 transition"
              >
                <td className="py-3 text-slate-800 font-medium">{row[0]}</td>
                <td className="py-3 text-slate-600">{row[1]}</td>
                <td className="py-3 text-slate-600">{row[2]}</td>
                <td className="py-3">
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded-full border font-medium ${badge}`}
                  >
                    {sig}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);

export default AppShowcase;

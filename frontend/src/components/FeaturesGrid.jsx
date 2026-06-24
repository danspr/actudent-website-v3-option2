import React from "react";
import { motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";
import {
  Radio,
  AlertTriangle,
  Target,
  Users,
  CheckCircle2,
  Bell,
  ChevronRight,
} from "lucide-react";

const icons = [Radio, AlertTriangle, Target, Users];

const FeaturesGrid = () => {
  const { t, lang } = useLang();
  const items = t.features.items;

  return (
    <section
      id="features"
      data-testid="features-section"
      className="relative py-24 sm:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="max-w-xl">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600">
              {t.features.label}
            </div>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tighter font-medium text-slate-900">
              {t.features.title}
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            4 / 4 modules live
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Big card: real-time bridge */}
          <FeatureCard
            data-testid="feature-card-0"
            className="md:col-span-8"
            tag={items[0].tag}
            title={items[0].title}
            body={items[0].body}
            Icon={icons[0]}
            visual={<RealtimeBridgeVisual lang={lang} />}
            big
          />
          {/* Alerts card */}
          <FeatureCard
            data-testid="feature-card-1"
            className="md:col-span-4"
            tag={items[1].tag}
            title={items[1].title}
            body={items[1].body}
            Icon={icons[1]}
            tone="amber"
            visual={<AlertCardVisual lang={lang} />}
          />
          {/* Student map */}
          <FeatureCard
            data-testid="feature-card-2"
            className="md:col-span-5"
            tag={items[2].tag}
            title={items[2].title}
            body={items[2].body}
            Icon={icons[2]}
            visual={<StudentMapVisual />}
          />
          {/* Two-way visibility */}
          <FeatureCard
            data-testid="feature-card-3"
            className="md:col-span-7"
            tag={items[3].tag}
            title={items[3].title}
            body={items[3].body}
            Icon={icons[3]}
            visual={<TwoWayVisual lang={lang} />}
          />
        </div>
      </div>
    </section>
  );
};

const FeatureCard = ({
  className = "",
  tag,
  title,
  body,
  Icon,
  visual,
  big = false,
  tone = "blue",
  ...rest
}) => {
  const toneClass =
    tone === "amber"
      ? "text-amber-600 bg-amber-50 border-amber-100"
      : "text-brand-600 bg-brand-50 border-brand-100";
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className={`group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 hover:-translate-y-0.5 hover:shadow-[0_10px_40px_-20px_rgba(15,23,42,0.18)] transition-all ${className}`}
      {...rest}
    >
      <div className="flex items-center gap-3">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border ${toneClass} font-mono text-[10px] uppercase tracking-[0.18em]`}
        >
          <Icon className="w-3 h-3" />
          {tag}
        </span>
      </div>
      <h3
        className={`mt-5 font-heading tracking-tight font-medium text-slate-900 ${
          big ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
        }`}
      >
        {title}
      </h3>
      <p className="mt-2 text-sm text-slate-500 leading-relaxed max-w-md">
        {body}
      </p>
      <div className="mt-6">{visual}</div>
    </motion.div>
  );
};

const RealtimeBridgeVisual = ({ lang }) => {
  const items = [
    {
      time: "09:14",
      label: lang === "id" ? "Kuis Matematika" : "Math Quiz",
      value: lang === "id" ? "92 / 100" : "92 / 100",
      tone: "emerald",
    },
    {
      time: "10:02",
      label: lang === "id" ? "Hadir di kelas" : "Marked Present",
      value: lang === "id" ? "Periode 2" : "Period 2",
      tone: "blue",
    },
    {
      time: "12:45",
      label: lang === "id" ? "Pinjam buku" : "Book checked out",
      value: lang === "id" ? "Sains 5B" : "Science 5B",
      tone: "slate",
    },
    {
      time: "14:20",
      label: lang === "id" ? "Catatan guru" : "Teacher note",
      value: lang === "id" ? "Hebat!" : "Great work!",
      tone: "emerald",
    },
  ];
  const toneMap = {
    emerald: "bg-emerald-50 text-emerald-700 border-emerald-100",
    blue: "bg-brand-50 text-brand-700 border-brand-100",
    slate: "bg-slate-50 text-slate-700 border-slate-100",
  };
  return (
    <div className="relative rounded-2xl border border-slate-200 bg-slate-50/60 p-3 sm:p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
          {lang === "id" ? "Hari ini · Aliran sinyal" : "Today · Signal feed"}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[10px] text-emerald-700 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          LIVE
        </span>
      </div>
      <ul className="space-y-2">
        {items.map((it, i) => (
          <li
            key={i}
            className="flex items-center gap-3 px-3 py-2 rounded-xl bg-white border border-slate-200"
          >
            <span className="font-mono text-[10px] text-slate-500 w-10 flex-shrink-0">
              {it.time}
            </span>
            <span className="text-sm text-slate-800 flex-1 truncate">
              {it.label}
            </span>
            <span
              className={`text-[11px] px-2 py-0.5 rounded-full border font-medium ${toneMap[it.tone]}`}
            >
              {it.value}
            </span>
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          </li>
        ))}
      </ul>
    </div>
  );
};

const AlertCardVisual = ({ lang }) => (
  <div className="relative rounded-2xl border border-amber-200 bg-amber-50/50 p-4">
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 rounded-xl bg-amber-100 grid place-items-center">
        <Bell className="w-4 h-4 text-amber-600" />
      </div>
      <div className="flex-1">
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-amber-700">
          {lang === "id" ? "Broken Link · Lab Kit" : "Broken Link · Lab Kit"}
        </div>
        <div className="mt-1 text-sm text-slate-800 font-medium">
          {lang === "id"
            ? "Aldo belum membawa lab kit untuk kelas Sains besok."
            : "Aldo hasn't brought lab kit for tomorrow's Science class."}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <button className="text-[11px] px-2.5 py-1 rounded-full bg-amber-600 text-white font-medium">
            {lang === "id" ? "Tindak lanjuti" : "Resolve"}
          </button>
          <button className="text-[11px] px-2.5 py-1 rounded-full border border-amber-300 text-amber-800 font-medium">
            {lang === "id" ? "Tunda" : "Snooze"}
          </button>
        </div>
      </div>
    </div>
  </div>
);

const StudentMapVisual = () => (
  <svg viewBox="0 0 400 220" className="w-full h-auto">
    <circle cx="200" cy="110" r="90" fill="none" stroke="#e2e8f0" />
    <circle cx="200" cy="110" r="55" fill="none" stroke="#e2e8f0" />
    {[
      { x: 200, y: 20, label: "Math" },
      { x: 290, y: 110, label: "Lib" },
      { x: 200, y: 200, label: "Bus" },
      { x: 110, y: 110, label: "Att" },
      { x: 265, y: 50, label: "Lab" },
      { x: 265, y: 170, label: "Note" },
    ].map((n, i) => (
      <g key={i}>
        <line
          x1="200"
          y1="110"
          x2={n.x}
          y2={n.y}
          stroke="#cbd5e1"
          strokeDasharray="2 4"
        />
        <circle cx={n.x} cy={n.y} r="12" fill="white" stroke="#94a3b8" />
        <text
          x={n.x}
          y={n.y + 3}
          textAnchor="middle"
          fontSize="7"
          fill="#475569"
          fontFamily="JetBrains Mono"
        >
          {n.label}
        </text>
      </g>
    ))}
    <circle cx="200" cy="110" r="22" fill="#00479e" />
    <text
      x="200"
      y="113"
      textAnchor="middle"
      fontSize="9"
      fill="white"
      fontFamily="Outfit"
      fontWeight="600"
    >
      STUDENT
    </text>
  </svg>
);

const TwoWayVisual = ({ lang }) => (
  <div className="grid grid-cols-2 gap-3">
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
        {lang === "id" ? "Guru" : "Teacher"}
      </div>
      <div className="mt-2 text-sm text-slate-800 font-medium">
        {lang === "id"
          ? "Tugas IPA dikumpulkan."
          : "Science assignment submitted."}
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-600">
        <ChevronRight className="w-3 h-3" /> {lang === "id" ? "Terkirim" : "Sent"}
      </div>
    </div>
    <div className="rounded-2xl border border-brand-200 bg-brand-50/50 p-4">
      <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-700">
        {lang === "id" ? "Orang Tua" : "Parent"}
      </div>
      <div className="mt-2 text-sm text-slate-800 font-medium">
        {lang === "id"
          ? "Terima kasih, Bu! Akan saya cek malam ini."
          : "Thanks! I'll review tonight."}
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-xs text-brand-700">
        <ChevronRight className="w-3 h-3" /> {lang === "id" ? "Dibaca" : "Read"}
      </div>
    </div>
  </div>
);

export default FeaturesGrid;

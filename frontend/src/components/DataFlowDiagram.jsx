import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";
import {
  BookOpen,
  GraduationCap,
  ClipboardCheck,
  Bus,
  FlaskConical,
  MessageSquare,
  User,
  Smartphone,
  AlertTriangle,
} from "lucide-react";

/*
  Layout:
   - Left column: 6 school entity nodes (sources)
   - Center: Student node (Central CI)
   - Right: Parent device (sink)
   - SVG paths animate "signals" from each source → student → parent
*/

const sources = [
  { id: "grade", label_en: "Grades", label_id: "Nilai", icon: GraduationCap, y: 60 },
  { id: "lib", label_en: "Library", label_id: "Perpustakaan", icon: BookOpen, y: 150 },
  { id: "att", label_en: "Attendance", label_id: "Kehadiran", icon: ClipboardCheck, y: 240 },
  { id: "bus", label_en: "Bus Route", label_id: "Rute Bus", icon: Bus, y: 330 },
  { id: "lab", label_en: "Lab Kit", label_id: "Lab Kit", icon: FlaskConical, y: 420, alert: true },
  { id: "note", label_en: "Teacher Note", label_id: "Catatan Guru", icon: MessageSquare, y: 510 },
];

const CENTER_X = 480;
const CENTER_Y = 285;
const LEFT_X = 110;
const RIGHT_X = 860;

const Signal = ({ pathId, delay = 0, color = "#0058be", duration = 2.4 }) => (
  <circle r="4" fill={color} filter="url(#glow)">
    <animateMotion
      dur={`${duration}s`}
      repeatCount="indefinite"
      begin={`${delay}s`}
      rotate="auto"
    >
      <mpath href={`#${pathId}`} />
    </animateMotion>
    <animate
      attributeName="opacity"
      values="0;1;1;0"
      keyTimes="0;0.1;0.9;1"
      dur={`${duration}s`}
      repeatCount="indefinite"
      begin={`${delay}s`}
    />
  </circle>
);

const DataFlowDiagram = () => {
  const { t, lang } = useLang();
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPulse((p) => (p + 1) % sources.length), 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="flow"
      data-testid="flow-section"
      className="relative py-24 sm:py-32 bg-slate-50 border-y border-slate-200/60"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600">
            {t.flow.label}
          </div>
          <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tighter font-medium text-slate-900">
            {t.flow.title}
          </h2>
          <p className="mt-4 text-slate-500 leading-relaxed">{t.flow.subtitle}</p>
        </div>

        {/* Diagram container */}
        <div
          data-testid="flow-diagram"
          className="mt-14 relative rounded-3xl bg-white border border-slate-200 shadow-[0_1px_0_rgba(15,23,42,0.04),0_24px_60px_-30px_rgba(15,23,42,0.15)] overflow-hidden"
        >
          {/* subtle grid */}
          <div className="absolute inset-0 bg-grid-slate opacity-50 pointer-events-none" />

          {/* Top bar */}
          <div className="relative flex items-center justify-between px-5 py-3 border-b border-slate-200/70 bg-white/70 backdrop-blur">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-300" />
              <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                actudent / smdb / live
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              {t.flow.caption}
            </div>
          </div>

          <div className="relative aspect-[16/10] sm:aspect-[16/8] w-full">
            <svg
              viewBox="0 0 960 570"
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#0058be" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Source -> Student curves */}
              {sources.map((s) => {
                const pathD = `M ${LEFT_X} ${s.y} C ${LEFT_X + 140} ${s.y}, ${
                  CENTER_X - 140
                } ${CENTER_Y}, ${CENTER_X} ${CENTER_Y}`;
                return (
                  <g key={s.id}>
                    <path
                      id={`p-${s.id}`}
                      d={pathD}
                      fill="none"
                      stroke={s.alert ? "#fbbf24" : "url(#lineGrad)"}
                      strokeWidth={s.alert ? "1.5" : "1.2"}
                      strokeDasharray={s.alert ? "5 6" : "0"}
                      opacity="0.9"
                    />
                  </g>
                );
              })}

              {/* Student -> Parent device */}
              <path
                id="p-out"
                d={`M ${CENTER_X} ${CENTER_Y} C ${CENTER_X + 140} ${CENTER_Y}, ${
                  RIGHT_X - 140
                } ${CENTER_Y}, ${RIGHT_X} ${CENTER_Y}`}
                fill="none"
                stroke="url(#lineGrad)"
                strokeWidth="2.4"
              />

              {/* Animated signals along each source path */}
              {sources.map((s, i) =>
                s.alert ? (
                  <Signal
                    key={s.id}
                    pathId={`p-${s.id}`}
                    delay={i * 0.4}
                    color="#f59e0b"
                    duration={2.6}
                  />
                ) : (
                  <Signal
                    key={s.id}
                    pathId={`p-${s.id}`}
                    delay={i * 0.35}
                    color="#0058be"
                    duration={2.6}
                  />
                )
              )}

              {/* Output signals */}
              <Signal pathId="p-out" delay={0} color="#10b981" duration={2.2} />
              <Signal pathId="p-out" delay={1.1} color="#10b981" duration={2.2} />

              {/* Center student node */}
              <g>
                <circle
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  r="56"
                  fill="white"
                  stroke="#cddef5"
                  strokeWidth="2"
                />
                <circle
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  r="40"
                  fill="#00479e"
                  opacity="0.06"
                />
                <circle
                  cx={CENTER_X}
                  cy={CENTER_Y}
                  r="26"
                  fill="#00479e"
                />
              </g>
              {/* Pulse ring */}
              <circle
                cx={CENTER_X}
                cy={CENTER_Y}
                r="56"
                fill="none"
                stroke="#0058be"
                strokeOpacity="0.5"
              >
                <animate
                  attributeName="r"
                  values="56;80;56"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
                <animate
                  attributeName="stroke-opacity"
                  values="0.4;0;0.4"
                  dur="3.2s"
                  repeatCount="indefinite"
                />
              </circle>

              {/* Right device frame */}
              <g>
                <rect
                  x={RIGHT_X - 38}
                  y={CENTER_Y - 64}
                  width="76"
                  height="128"
                  rx="14"
                  fill="white"
                  stroke="#e2e8f0"
                  strokeWidth="2"
                />
                <rect
                  x={RIGHT_X - 30}
                  y={CENTER_Y - 56}
                  width="60"
                  height="112"
                  rx="9"
                  fill="#f8fafc"
                />
                <rect
                  x={RIGHT_X - 24}
                  y={CENTER_Y - 48}
                  width="48"
                  height="6"
                  rx="3"
                  fill="#cbd5e1"
                />
                <rect
                  x={RIGHT_X - 24}
                  y={CENTER_Y - 36}
                  width="34"
                  height="6"
                  rx="3"
                  fill="#cbd5e1"
                />
                <rect
                  x={RIGHT_X - 24}
                  y={CENTER_Y - 18}
                  width="48"
                  height="20"
                  rx="5"
                  fill="#cddef5"
                />
                <rect
                  x={RIGHT_X - 24}
                  y={CENTER_Y + 8}
                  width="48"
                  height="20"
                  rx="5"
                  fill="#fef3c7"
                />
                <rect
                  x={RIGHT_X - 24}
                  y={CENTER_Y + 34}
                  width="48"
                  height="16"
                  rx="5"
                  fill="#e2e8f0"
                />
              </g>
            </svg>

            {/* HTML overlay: source node cards positioned absolutely on svg */}
            <div className="absolute inset-0 pointer-events-none">
              {sources.map((s, i) => {
                const Icon = s.icon;
                const isActive = pulse === i;
                // position based on viewBox math, but using percentages
                const topPct = (s.y / 570) * 100;
                return (
                  <div
                    key={s.id}
                    data-testid={`flow-node-${s.id}`}
                    className="absolute -translate-y-1/2"
                    style={{ top: `${topPct}%`, left: "2%" }}
                  >
                    <div
                      className={`flex items-center gap-2.5 pr-4 pl-2 py-1.5 rounded-full bg-white border ${
                        s.alert
                          ? "border-amber-200"
                          : "border-slate-200"
                      } shadow-sm transition-all ${
                        isActive ? "scale-105 ring-2 ring-blue-100" : ""
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-full grid place-items-center ${
                          s.alert
                            ? "bg-amber-50 text-amber-600"
                            : "bg-brand-50 text-brand-600"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                      <span className="text-xs font-medium text-slate-700">
                        {lang === "id" ? s.label_id : s.label_en}
                      </span>
                      {s.alert && (
                        <AlertTriangle className="w-3 h-3 text-amber-500" />
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Center student label */}
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 text-center"
                style={{ top: "50%", left: "50%" }}
              >
                <div className="grid place-items-center w-12 h-12">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                    {lang === "id" ? "Siswa · CI Utama" : "Student · Central CI"}
                  </span>
                </div>
              </div>

              {/* Right parent label */}
              <div
                className="absolute -translate-y-1/2 text-center"
                style={{ top: "50%", right: "3%" }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 shadow-sm">
                  <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600">
                    {lang === "id" ? "Aplikasi Orang Tua" : "Parent App"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="relative flex flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4 border-t border-slate-200/70 bg-white/60 backdrop-blur text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-500" />
              {t.flow.legend_signal}
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-slate-400" />
              {t.flow.legend_node}
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              {t.flow.legend_alert}
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              {lang === "id" ? "Sampai ke orang tua" : "Delivered to parent"}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DataFlowDiagram;

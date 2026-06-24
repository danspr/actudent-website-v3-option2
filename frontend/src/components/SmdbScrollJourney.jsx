import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "../i18n/LanguageContext";
import { Database, Network, Activity, AlertOctagon } from "lucide-react";

const stepIcons = [Database, Network, Activity, AlertOctagon];
const stepAccents = ["#00479e", "#0058be", "#10b981", "#f59e0b"];

const SmdbScrollJourney = () => {
  const { t } = useLang();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const steps = t.smdb.steps;

  return (
    <section
      id="smdb"
      data-testid="smdb-section"
      ref={sectionRef}
      className="relative bg-white"
      style={{ minHeight: `${steps.length * 90}vh` }}
    >
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="max-w-7xl mx-auto w-full px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          {/* LEFT */}
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-brand-600">
              {t.smdb.label}
            </div>
            <h2 className="mt-4 font-heading text-3xl sm:text-4xl lg:text-5xl tracking-tighter font-medium text-slate-900">
              {t.smdb.title}
            </h2>
            <p className="mt-4 text-slate-500 leading-relaxed max-w-xl">
              {t.smdb.intro}
            </p>

            <ol className="mt-10 space-y-5">
              {steps.map((step, i) => (
                <StepListItem
                  key={i}
                  step={step}
                  index={i}
                  total={steps.length}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </ol>
          </div>

          {/* RIGHT */}
          <div className="lg:col-span-6 xl:col-span-7">
            <StepVisual scrollYProgress={scrollYProgress} steps={steps} />
          </div>
        </div>
      </div>
    </section>
  );
};

const StepListItem = ({ step, index, total, scrollYProgress }) => {
  const start = index / total;
  const end = (index + 1) / total;
  const mid = (start + end) / 2;
  const opacity = useTransform(
    scrollYProgress,
    [start - 0.05, mid, end + 0.05],
    [0.25, 1, 0.25]
  );
  const x = useTransform(
    scrollYProgress,
    [start - 0.05, mid, end + 0.05],
    [-8, 0, -4]
  );
  const Icon = stepIcons[index] || Database;
  return (
    <motion.li
      data-testid={`smdb-step-${index}`}
      style={{ opacity, x }}
      className="flex items-start gap-4"
    >
      <div className="flex-shrink-0 w-10 h-10 rounded-xl border border-slate-200 grid place-items-center bg-white">
        <Icon className="w-4 h-4" style={{ color: stepAccents[index] }} />
      </div>
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
          {step.num}
        </div>
        <div className="mt-1 font-heading text-lg sm:text-xl text-slate-900 font-medium tracking-tight">
          {step.title}
        </div>
        <p className="mt-1.5 text-sm text-slate-500 leading-relaxed max-w-md">
          {step.body}
        </p>
      </div>
    </motion.li>
  );
};

const StepVisual = ({ scrollYProgress, steps }) => {
  return (
    <div className="relative w-full aspect-[4/3] rounded-3xl border border-slate-200 bg-slate-50 overflow-hidden">
      <div className="absolute inset-0 bg-grid-slate opacity-40" />
      {steps.map((_, i) => (
        <StepPane
          key={i}
          index={i}
          total={steps.length}
          scrollYProgress={scrollYProgress}
        />
      ))}
      <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
        {steps.map((_, i) => (
          <ProgressBar
            key={i}
            i={i}
            total={steps.length}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </div>
  );
};

const StepPane = ({ index, total, scrollYProgress }) => {
  const start = index / total;
  const end = (index + 1) / total;
  const mid = (start + end) / 2;
  const opacity = useTransform(
    scrollYProgress,
    [start - 0.04, mid, end + 0.04],
    [0, 1, 0]
  );
  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 grid place-items-center"
    >
      <StepIllustration index={index} />
    </motion.div>
  );
};

const ProgressBar = ({ i, total, scrollYProgress }) => {
  const start = i / total;
  const end = (i + 1) / total;
  const width = useTransform(scrollYProgress, [start, end], ["0%", "100%"]);
  return (
    <div className="flex-1 h-[3px] bg-slate-200 rounded-full overflow-hidden">
      <motion.div
        style={{ width }}
        className="h-full bg-brand-500 rounded-full"
      />
    </div>
  );
};

const StepIllustration = ({ index }) => {
  if (index === 0) {
    return (
      <svg viewBox="0 0 500 380" className="w-[85%] h-[85%]">
        <defs>
          <linearGradient id="il0" x1="0" x2="1">
            <stop offset="0" stopColor="#0058be" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#0058be" stopOpacity="0.7" />
            <stop offset="1" stopColor="#0058be" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        {[80, 150, 220, 290].map((y, i) => (
          <path
            key={i}
            d={`M 40 ${y} Q 250 ${y - 30}, 460 ${y}`}
            stroke="url(#il0)"
            strokeWidth="2"
            fill="none"
            className="animate-dash-flow"
          />
        ))}
        <text
          x="250"
          y="350"
          textAnchor="middle"
          className="font-mono"
          fontSize="10"
          fill="#64748b"
          letterSpacing="2"
        >
          DATA IN MOTION
        </text>
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 500 380" className="w-[85%] h-[85%]">
        <circle cx="250" cy="190" r="120" fill="none" stroke="#e2e8f0" />
        <circle cx="250" cy="190" r="80" fill="none" stroke="#e2e8f0" />
        {[0, 60, 120, 180, 240, 300].map((deg, i) => {
          const r = 120;
          const x = 250 + r * Math.cos((deg * Math.PI) / 180);
          const y = 190 + r * Math.sin((deg * Math.PI) / 180);
          return (
            <g key={i}>
              <line
                x1="250"
                y1="190"
                x2={x}
                y2={y}
                stroke="#cbd5e1"
                strokeDasharray="3 4"
              />
              <circle cx={x} cy={y} r="10" fill="white" stroke="#94a3b8" />
            </g>
          );
        })}
        <circle cx="250" cy="190" r="26" fill="#00479e" />
        <text
          x="250"
          y="350"
          textAnchor="middle"
          className="font-mono"
          fontSize="10"
          fill="#64748b"
          letterSpacing="2"
        >
          STUDENT · CENTRAL CI
        </text>
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 500 380" className="w-[85%] h-[85%]">
        {[60, 110, 160, 210, 260, 310].map((y, i) => (
          <g key={i}>
            <rect
              x="60"
              y={y}
              width={120 + i * 20}
              height="18"
              rx="4"
              fill="#cddef5"
            />
            <rect
              x={200 + i * 20}
              y={y}
              width="180"
              height="18"
              rx="4"
              fill="#f1f5f9"
            />
            <circle cx="40" cy={y + 9} r="4" fill="#0058be">
              <animate
                attributeName="opacity"
                values="0.3;1;0.3"
                dur="1.6s"
                repeatCount="indefinite"
                begin={`${i * 0.2}s`}
              />
            </circle>
          </g>
        ))}
        <text
          x="250"
          y="365"
          textAnchor="middle"
          className="font-mono"
          fontSize="10"
          fill="#64748b"
          letterSpacing="2"
        >
          LIVE DEPENDENCY FEED
        </text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 500 380" className="w-[85%] h-[85%]">
      <path d="M 60 190 L 200 190" stroke="#10b981" strokeWidth="3" />
      <path d="M 300 190 L 440 190" stroke="#10b981" strokeWidth="3" />
      <path
        d="M 200 190 L 250 165"
        stroke="#f59e0b"
        strokeWidth="3"
        strokeDasharray="6 6"
      />
      <path
        d="M 250 215 L 300 190"
        stroke="#f59e0b"
        strokeWidth="3"
        strokeDasharray="6 6"
      />
      <circle cx="60" cy="190" r="14" fill="#10b981" />
      <circle cx="440" cy="190" r="14" fill="#10b981" />
      <g>
        <circle cx="250" cy="190" r="32" fill="#fef3c7" />
        <circle
          cx="250"
          cy="190"
          r="32"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2"
        >
          <animate
            attributeName="r"
            values="32;42;32"
            dur="1.8s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="0.7;0;0.7"
            dur="1.8s"
            repeatCount="indefinite"
          />
        </circle>
        <text
          x="250"
          y="196"
          textAnchor="middle"
          fontSize="22"
          fill="#b45309"
          fontWeight="700"
        >
          !
        </text>
      </g>
      <text
        x="250"
        y="350"
        textAnchor="middle"
        className="font-mono"
        fontSize="10"
        fill="#64748b"
        letterSpacing="2"
      >
        BROKEN LINK DETECTED
      </text>
    </svg>
  );
};

export default SmdbScrollJourney;

import React from "react";
import { useLang } from "../i18n/LanguageContext";

const Footer = () => {
  const { t } = useLang();
  const l = t.footer.links;
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-white border-t border-slate-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-20 pb-6">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-slate-900 grid place-items-center">
                <span className="w-2 h-2 rounded-full bg-blue-400" />
              </span>
              <span className="font-heading text-lg font-semibold tracking-tight text-slate-900">
                Actudent
              </span>
            </div>
            <p className="mt-4 max-w-sm text-slate-500 leading-relaxed">
              {t.footer.tagline}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-500">
                SMDB v3 · live
              </span>
            </div>
          </div>

          <FooterCol title={t.footer.product}>
            <FooterLink href="#flow">{l.flow}</FooterLink>
            <FooterLink href="#smdb">{l.methodology}</FooterLink>
            <FooterLink href="#features">{l.features}</FooterLink>
            <FooterLink href="#pricing">{l.pricing}</FooterLink>
          </FooterCol>
          <FooterCol title={t.footer.company}>
            <FooterLink href="#demo">{l.contact}</FooterLink>
            <FooterLink href="#">{l.about}</FooterLink>
            <FooterLink href="#">{l.careers}</FooterLink>
          </FooterCol>
          <FooterCol title={t.footer.legal}>
            <FooterLink href="#">{l.privacy}</FooterLink>
            <FooterLink href="#">{l.terms}</FooterLink>
          </FooterCol>
        </div>
      </div>

      {/* Massive brand text */}
      <div className="relative">
        <div className="select-none pointer-events-none overflow-hidden">
          <div className="font-heading text-[18vw] leading-none font-bold tracking-tighter text-slate-100 text-center -mb-[2vw]">
            ACTUDENT
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-500">{t.footer.copy}</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
            Built with the SMDB Methodology
          </p>
        </div>
      </div>
    </footer>
  );
};

const FooterCol = ({ title, children }) => (
  <div className="md:col-span-2">
    <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
      {title}
    </div>
    <ul className="mt-4 space-y-2.5">{children}</ul>
  </div>
);

const FooterLink = ({ href, children }) => (
  <li>
    <a
      href={href}
      className="text-sm text-slate-600 hover:text-slate-900 transition"
    >
      {children}
    </a>
  </li>
);

export default Footer;

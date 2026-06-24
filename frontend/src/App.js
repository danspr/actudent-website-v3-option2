import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import LogosStrip from "./components/LogosStrip";
import DataFlowDiagram from "./components/DataFlowDiagram";
import SmdbScrollJourney from "./components/SmdbScrollJourney";
import AppShowcase from "./components/AppShowcase";
import FeaturesGrid from "./components/FeaturesGrid";
import Benefits from "./components/Benefits";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import DemoRequest from "./components/DemoRequest";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

const Landing = () => {
  return (
    <div className="App font-body bg-white text-slate-900" data-testid="landing-root">
      <Header />
      <main>
        <Hero />
        <LogosStrip />
        <DataFlowDiagram />
        <SmdbScrollJourney />
        <AppShowcase />
        <FeaturesGrid />
        <Benefits />
        <Testimonials />
        <Pricing />
        <FAQ />
        <DemoRequest />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;

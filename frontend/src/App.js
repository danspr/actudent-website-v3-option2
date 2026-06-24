import React from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "./i18n/LanguageContext";
import Header from "./components/Header";
import Hero from "./components/Hero";
import DataFlowDiagram from "./components/DataFlowDiagram";
import SmdbScrollJourney from "./components/SmdbScrollJourney";
import FeaturesGrid from "./components/FeaturesGrid";
import Benefits from "./components/Benefits";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

const Landing = () => {
  return (
    <div className="App font-body bg-white text-slate-900" data-testid="landing-root">
      <Header />
      <main>
        <Hero />
        <DataFlowDiagram />
        <SmdbScrollJourney />
        <FeaturesGrid />
        <Benefits />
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

import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import FourPillarTest from "./components/FourPillarTest.jsx";
import Pillars from "./components/Pillars.jsx";
import Platform from "./components/Platform.jsx";
import Impact from "./components/Impact.jsx";
import AnalysisTeaser from "./components/AnalysisTeaser.jsx";
import Donate from "./components/Donate.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Analysis from "./pages/Analysis.jsx";
import Favorability from "./pages/Favorability.jsx";
import Implementation from "./pages/Implementation.jsx";
import Chapter from "./pages/Chapter.jsx";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 50);
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/analysis" element={<Analysis />} />
        <Route path="/favorability" element={<Favorability />} />
        <Route path="/implementation" element={<Implementation />} />
        <Route path="/chapter/:ch" element={<Chapter />} />
      </Routes>
      <Footer />
    </>
  );
}

function Home() {
  return (
    <main>
      <Hero />
      <FourPillarTest />
      <Pillars />
      <Platform />
      <Impact />
      <AnalysisTeaser />
      <Donate />
      <Contact />
    </main>
  );
}

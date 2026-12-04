import React, { useEffect, Suspense, lazy } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import DoctrineCallout from "./components/DoctrineCallout.jsx";
import Reclamations from "./components/Reclamations.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ShareBanner from "./components/ShareBanner.jsx";
import Analysis from "./pages/Analysis.jsx";
import Favorability from "./pages/Favorability.jsx";
import Implementation from "./pages/Implementation.jsx";
import Novelty from "./pages/Novelty.jsx";
import Chapter from "./pages/Chapter.jsx";
import PlatformPage from "./pages/PlatformPage.jsx";
import ReclamationsPage from "./pages/ReclamationsPage.jsx";
import FivePillarTestPage from "./pages/FivePillarTestPage.jsx";
import ImpactPage from "./pages/ImpactPage.jsx";
import Fiscal from "./pages/Fiscal.jsx";
import Healthcare from "./pages/Healthcare.jsx";
import Housing from "./pages/Housing.jsx";
import Wages from "./pages/Wages.jsx";
// Inflation page merged into Fiscal — /inflation redirects to /fiscal
import Candidates from "./pages/Candidates.jsx";
import Scorecard from "./pages/Scorecard.jsx";
import Economy from "./pages/Economy.jsx";
import Employment from "./pages/Employment.jsx";
import GovernmentTrust from "./pages/GovernmentTrust.jsx";
import Taxation from "./pages/Taxation.jsx";
// Issue search (Dec 2026): /search, /issues, /issues/:id. Data is lazy-loaded.
import SearchPage from "./pages/SearchPage.jsx";
import IssuesIndex from "./pages/IssuesIndex.jsx";
import IssuePage from "./pages/IssuePage.jsx";
// Accountability pages (Corruption Score profile/methodology, Money Map, ZIP
// lookup) are lazy so they do not grow the main bundle; their data is fetched
// from /data/accountability at runtime.
const MoneyMap = lazy(() => import("./pages/scorecard/MoneyMap.jsx"));
const MemberProfile = lazy(() => import("./pages/scorecard/MemberProfile.jsx"));
const ScoreMethodology = lazy(() => import("./pages/scorecard/Methodology.jsx"));
const MyReps = lazy(() => import("./pages/scorecard/MyReps.jsx"));

const lazyFallback = (
  <main style={{ minHeight: "100vh", paddingTop: 140, textAlign: "center", color: "#8B96AB", fontFamily: "monospace", fontSize: 12, letterSpacing: "0.12em" }}>
    LOADING…
  </main>
);
const withSuspense = (el) => <Suspense fallback={lazyFallback}>{el}</Suspense>;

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
        <Route path="/five-pillar-test" element={<FivePillarTestPage />} />
        <Route path="/reclamations" element={<ReclamationsPage />} />
        <Route path="/platform" element={<PlatformPage />} />
        <Route path="/impact" element={<ImpactPage />} />
        <Route path="/analysis" element={<Analysis />} />
        <Route path="/fiscal" element={<Fiscal />} />
        <Route path="/healthcare" element={<Healthcare />} />
        <Route path="/housing" element={<Housing />} />
        <Route path="/wages" element={<Wages />} />
        <Route path="/inflation" element={<Navigate to="/fiscal" replace />} />
        <Route path="/favorability" element={<Favorability />} />
        <Route path="/novelty" element={<Novelty />} />
        <Route path="/implementation" element={<Implementation />} />
        <Route path="/candidates" element={<Candidates />} />
        <Route path="/scorecard" element={<Scorecard />} />
        <Route path="/scorecard/member/:bioguide" element={withSuspense(<MemberProfile />)} />
        <Route path="/scorecard/methodology" element={withSuspense(<ScoreMethodology />)} />
        <Route path="/scorecard/my-reps" element={withSuspense(<MyReps />)} />
        <Route path="/money-map" element={withSuspense(<MoneyMap />)} />
        <Route path="/economy" element={<Economy />} />
        <Route path="/employment" element={<Employment />} />
        <Route path="/government-trust" element={<GovernmentTrust />} />
        <Route path="/taxation" element={<Taxation />} />
        <Route path="/chapter/:ch" element={<Chapter />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/issues" element={<IssuesIndex />} />
        <Route path="/issues/:id" element={<IssuePage />} />
      </Routes>
      <Footer />
    </>
  );
}

function Home() {
  return (
    <main>
      <Hero />
      <DoctrineCallout />
      <Reclamations />
      <Contact />
      <ShareBanner />
    </main>
  );
}

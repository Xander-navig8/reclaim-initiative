import React, { Suspense, lazy, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Nav from "./components/Nav.jsx";
import SkipLink from "./ui/SkipLink.jsx";
import TitleManager from "./ui/TitleManager.jsx";
import Hero from "./components/Hero.jsx";
import DoctrineCallout from "./components/DoctrineCallout.jsx";
import Reclamations from "./components/Reclamations.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ShareBanner from "./components/ShareBanner.jsx";
import Founder from "./components/Founder.jsx";

// Route-level code splitting (Dec 2026): every non-Home page is its own
// chunk, so the chapter text (chapter-content.js) and the scorecard data only
// download when their routes are visited.
const Analysis = lazy(() => import("./pages/Analysis.jsx"));
const Favorability = lazy(() => import("./pages/Favorability.jsx"));
const Implementation = lazy(() => import("./pages/Implementation.jsx"));
const Novelty = lazy(() => import("./pages/Novelty.jsx"));
const Chapter = lazy(() => import("./pages/Chapter.jsx"));
const PlatformPage = lazy(() => import("./pages/PlatformPage.jsx"));
const ReclamationsPage = lazy(() => import("./pages/ReclamationsPage.jsx"));
const FivePillarTestPage = lazy(() => import("./pages/FivePillarTestPage.jsx"));
const ImpactPage = lazy(() => import("./pages/ImpactPage.jsx"));
const Fiscal = lazy(() => import("./pages/Fiscal.jsx"));
const Healthcare = lazy(() => import("./pages/Healthcare.jsx"));
const Housing = lazy(() => import("./pages/Housing.jsx"));
const Wages = lazy(() => import("./pages/Wages.jsx"));
// Inflation page merged into Fiscal — /inflation redirects to /fiscal
const Candidates = lazy(() => import("./pages/Candidates.jsx"));
const Scorecard = lazy(() => import("./pages/Scorecard.jsx"));
const Economy = lazy(() => import("./pages/Economy.jsx"));
const Employment = lazy(() => import("./pages/Employment.jsx"));
const GovernmentTrust = lazy(() => import("./pages/GovernmentTrust.jsx"));
const Taxation = lazy(() => import("./pages/Taxation.jsx"));
// /about (ported from the live site, Dec 2026): the full Founder biography.
const About = lazy(() => import("./pages/About.jsx"));
// Issue search (Dec 2026): /search, /issues, /issues/:id. The dataset itself
// is lazy-loaded by issuesStore; the pages are route chunks like the rest.
const SearchPage = lazy(() => import("./pages/SearchPage.jsx"));
const IssuesIndex = lazy(() => import("./pages/IssuesIndex.jsx"));
const IssuePage = lazy(() => import("./pages/IssuePage.jsx"));
// Accountability pages (Corruption Score profile/methodology, Money Map, ZIP
// lookup) are lazy so they do not grow the main bundle; their data is fetched
// from /data/accountability at runtime.
const MoneyMap = lazy(() => import("./pages/scorecard/MoneyMap.jsx"));
const MemberProfile = lazy(() => import("./pages/scorecard/MemberProfile.jsx"));
const ScoreMethodology = lazy(() => import("./pages/scorecard/Methodology.jsx"));
const MyReps = lazy(() => import("./pages/scorecard/MyReps.jsx"));

// Non-textual fallback while a route chunk loads (keeps page text identical).
function RouteFallback() {
  return <div className="route-fallback" role="status" aria-busy="true" />;
}

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Lazy route chunks may still be loading: retry briefly for the target.
      let tries = 0;
      let timer = 0;
      const attempt = () => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        if (tries++ < 20) timer = window.setTimeout(attempt, 50);
      };
      timer = window.setTimeout(attempt, 50);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    return undefined;
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <SkipLink />
      <ScrollManager />
      <TitleManager />
      <Nav />
      {/* Skip-link target; pages keep their own <main>. */}
      <div id="main" tabIndex={-1}>
      <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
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
        <Route path="/scorecard/member/:bioguide" element={<MemberProfile />} />
        <Route path="/scorecard/methodology" element={<ScoreMethodology />} />
        <Route path="/scorecard/my-reps" element={<MyReps />} />
        <Route path="/money-map" element={<MoneyMap />} />
        <Route path="/economy" element={<Economy />} />
        <Route path="/employment" element={<Employment />} />
        <Route path="/government-trust" element={<GovernmentTrust />} />
        <Route path="/taxation" element={<Taxation />} />
        <Route path="/chapter/:ch" element={<Chapter />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/issues" element={<IssuesIndex />} />
        <Route path="/issues/:id" element={<IssuePage />} />
      </Routes>
      </Suspense>
      </div>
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
      <Founder />
      <Contact />
      <ShareBanner />
    </main>
  );
}

import React from "react";
import { T } from "../styles/theme.js";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";
import Founder from "../components/Founder.jsx";
import ShareBanner from "../components/ShareBanner.jsx";

// /about — ported from the live site (Dec 2026): breadcrumb, the full Founder
// section, then the share banner.
export default function About() {
  return (
    <main style={{ background: T.bg, color: T.text, minHeight: "100vh", paddingTop: 96 }}>
      <PageBreadcrumb label="About the Founder" />
      <Founder variant="full" />
      <ShareBanner />
    </main>
  );
}

import React from "react";
import { T } from "../styles/theme.js";
import Impact from "../components/Impact.jsx";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";
import ShareBanner from "../components/ShareBanner.jsx";

export default function ImpactPage() {
  return (
    <main style={{ background: T.bg, color: T.text, paddingTop: 80 }}>
      <PageBreadcrumb label="Household Impact" />
      <Impact />
      <ShareBanner />
    </main>
  );
}

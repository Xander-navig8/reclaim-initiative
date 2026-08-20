import React from "react";
import { T } from "../styles/theme.js";
import FivePillarTest from "../components/FivePillarTest.jsx";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";

// Standalone /five-pillar-test page — wraps the binding analytical standard
// section as a routable page so it can be linked directly from the nav and
// from chapter references.
export default function FivePillarTestPage() {
  return (
    <main style={{ background: T.bg, color: T.text, paddingTop: 80 }}>
      <PageBreadcrumb label="The Five-Pillar Law Test" />
      <FivePillarTest />
    </main>
  );
}

import React from "react";
import { T } from "../styles/theme.js";
import Reclamations from "../components/Reclamations.jsx";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";

// Standalone /reclamations page — wraps the existing Reclamations section
// (twelve cards + Executive Spine) as a routable page.
export default function ReclamationsPage() {
  return (
    <main style={{ background: T.bg, color: T.text, paddingTop: 80 }}>
      <PageBreadcrumb label="The Twelve Reclamations" />
      <Reclamations headingAs="h1" />
    </main>
  );
}

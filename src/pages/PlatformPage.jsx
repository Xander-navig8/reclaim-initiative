import React from "react";
import { T } from "../styles/theme.js";
import Platform from "../components/Platform.jsx";
import PageBreadcrumb from "../components/PageBreadcrumb.jsx";
import ShareBanner from "../components/ShareBanner.jsx";

export default function PlatformPage() {
  return (
    <main style={{ background: T.bg, color: T.text, paddingTop: 80 }}>
      <PageBreadcrumb label="Complete Platform" />
      <Platform />
      <ShareBanner />
    </main>
  );
}

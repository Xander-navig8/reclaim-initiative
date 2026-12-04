import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const SITE_NAME = "The Reclaim Initiative";
const DEFAULT_TITLE = "The Reclaim Initiative — Reclaim Our Country";

// Per-page <title> = "{page H1 text} — The Reclaim Initiative", read from the
// page's own first <h1> so no page-specific strings are typed here. Chapter
// pages set their own title (pages/Chapter.jsx) and are skipped. Home keeps the
// original index.html title.
export default function TitleManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname.startsWith("/chapter/")) return undefined;
    if (pathname === "/") {
      document.title = DEFAULT_TITLE;
      return undefined;
    }
    const apply = () => {
      const h1 = document.querySelector("#main h1");
      if (!h1) return false;
      const text = (h1.textContent || "").replace(/\s+/g, " ").trim();
      if (text) document.title = `${text} — ${SITE_NAME}`;
      return true;
    };
    if (apply()) return undefined;
    // Lazy routes commit after this effect — wait for the h1 to appear.
    const root = document.getElementById("main") || document.body;
    const obs = new MutationObserver(() => {
      if (apply()) obs.disconnect();
    });
    obs.observe(root, { childList: true, subtree: true });
    return () => obs.disconnect();
  }, [pathname]);

  return null;
}

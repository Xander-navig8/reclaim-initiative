import React from "react";

// First focusable element on every page. Jumps to <div id="main"> (App.jsx).
export default function SkipLink() {
  return (
    <a
      href="#main"
      className="skip-link"
      onClick={(e) => {
        const el = document.getElementById("main");
        if (el) {
          e.preventDefault();
          el.focus({ preventScroll: false });
          el.scrollIntoView({ block: "start" });
        }
      }}
    >
      Skip to content
    </a>
  );
}

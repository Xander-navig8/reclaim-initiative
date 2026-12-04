import React from "react";

// "Read the full platform book (PDF)" — the complete platform as one PDF,
// served from public/ (Dec 2026). One component so the label and target are
// typed once; `variant` picks the shared button style for the placement.
export const BOOK_PDF_HREF = "/Reclaim_Platform_Book.pdf";
export const BOOK_PDF_LABEL = "Read the full platform book (PDF)";
export const BOOK_PDF_FILENAME = "Reclaim_Platform_Book.pdf";

export default function BookDownload({ variant = "link", className = "" }) {
  const cls =
    variant === "outline"
      ? `btn btn-outline btn-sm ${className}`.trim()
      : `btn-link ${className}`.trim();
  return (
    <a
      href={BOOK_PDF_HREF}
      download={BOOK_PDF_FILENAME}
      type="application/pdf"
      className={cls}
      aria-label={`${BOOK_PDF_LABEL}, download`}
    >
      {BOOK_PDF_LABEL} ↓
    </a>
  );
}

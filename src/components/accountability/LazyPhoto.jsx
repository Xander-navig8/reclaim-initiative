import React, { useState } from "react";
import { T } from "../../styles/theme.js";
import { PHOTO_BASE } from "../../data/accountability/config.js";
import { initials } from "../../data/accountability/score.js";

/**
 * Lazy member photo with an initials placeholder on error.
 * `loading="lazy"` + `decoding="async"`; callers must only render rows that are
 * actually on the page (pagination) so first paint stays under ~60 images.
 */
export default function LazyPhoto({ bioguide, src, name, size = 36, eager = false, style }) {
  const [failed, setFailed] = useState(false);
  const url = src || (bioguide ? `${PHOTO_BASE}${bioguide}.jpg` : null);
  if (!url || failed) {
    return (
      <div
        aria-hidden
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: T.surface2,
          border: `1px solid ${T.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: Math.max(13, size * 0.34),
          fontWeight: 800,
          fontFamily: T.fontMono,
          color: T.muted,
          flexShrink: 0,
          ...style,
        }}
      >
        {initials(name)}
      </div>
    );
  }
  return (
    <img
      src={url}
      alt=""
      width={size}
      height={size}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        objectFit: "cover",
        objectPosition: "top",
        border: `2px solid ${T.border}`,
        flexShrink: 0,
        background: T.surface2,
        ...style,
      }}
      onError={() => setFailed(true)}
    />
  );
}

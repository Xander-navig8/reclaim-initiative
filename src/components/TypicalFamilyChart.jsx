import React from "react";
import { T } from "../styles/theme.js";
import { TYPICAL_FAMILY, ROLLUP_SOURCE, fmtUsd } from "../data/household-rollup.js";
import { getHorizon } from "./HorizonToggle.jsx";
import { ChartFigure, DivergingBars, ModelPending } from "./charts.jsx";

// Dec 2026 household rollup: the typical family's yearly change vs the CBO
// baseline at one horizon — taxes, wages, health premium, out-of-pocket and
// the net, with the model's range as a whisker. Years 1 and 5 are not
// modeled; Year 20 components are not stored by the model (net only). Used
// on /impact (horizon toggle) and /analysis (Year 10 / Year 20 side by side).
const componentRange = (h, key) => {
  const c = h.partsByCase?.cautious?.[key];
  const d = h.partsByCase?.design?.[key];
  return typeof c === "number" && typeof d === "number" ? [Math.min(c, d), Math.max(c, d)] : undefined;
};
export function typicalFamilyItems(horizon) {
  const h = TYPICAL_FAMILY.horizons[horizon];
  if (!h) return [];
  const pendingText = h.componentsPending ? "Not stored by the model" : undefined;
  return [
    { label: "Federal taxes (FCT + Legacy-and-Floor Charge, after deductions)", value: h.taxes, range: componentRange(h, "taxes"), pendingText },
    { label: "After-tax wages", value: h.wages, range: componentRange(h, "wages"), pendingText },
    { label: "Worker health premium", value: h.health, range: componentRange(h, "health"), pendingText },
    { label: "Out-of-pocket health costs", value: h.oop, range: componentRange(h, "oop"), pendingText },
    { label: "Net change", value: h.net, range: h.range, strong: true, color: h.net >= 0 ? T.blue : T.red },
    ...(h.homebuyer
      ? [{ label: "Net if buying the median home that year (adds housing)", value: h.homebuyer.net, range: h.homebuyer.range, sub: `housing ${fmtUsd(h.homebuyer.housing)}` }]
      : []),
  ];
}

export function typicalFamilyTakeaway(horizon) {
  const h = TYPICAL_FAMILY.horizons[horizon];
  const hLong = getHorizon(horizon).long;
  if (!h) return `Typical family at ${hLong}: model pending`;
  const parts = h.taxes == null
    ? "components (taxes, wages, health) not stored by the model"
    : `taxes ${fmtUsd(h.taxes)}, after-tax wages ${fmtUsd(h.wages)}, health premium ${fmtUsd(h.health)}, out-of-pocket ${fmtUsd(h.oop)}`;
  return `Typical family at ${hLong}: ${parts}; net ${fmtUsd(h.net)} a year (range ${fmtUsd(h.range[0])} to ${fmtUsd(h.range[1])}), 2026 dollars vs the CBO baseline [estimate]`;
}

export default function TypicalFamilyChart({ horizon, title, compact = false }) {
  const h = TYPICAL_FAMILY.horizons[horizon];
  const hLong = getHorizon(horizon).long;
  const items = typicalFamilyItems(horizon);
  const takeaway = typicalFamilyTakeaway(horizon);
  return (
    <ChartFigure
      title={title}
      source={`${ROLLUP_SOURCE}. Positive = better off; negative = worse off.${h?.componentsPending ? ` ${h.componentsPending}.` : h ? " Components: PAAT-42 final run household_parts_yr10, middle case; whiskers = cautious to as designed." : ""}`}
      estimate
      compact={compact}
      table={
        h
          ? {
              columns: ["Item", hLong, "Range (low)", "Range (high)"],
              rows: items.map((it) => [it.label, it.value == null ? it.pendingText || null : fmtUsd(it.value), it.range ? fmtUsd(it.range[0]) : null, it.range ? fmtUsd(it.range[1]) : null]),
            }
          : null
      }
      tableCaption={`Typical family, ${hLong} — yearly change vs the CBO baseline (2026 $)`}
    >
      {h ? (
        <DivergingBars
          items={items}
          format={fmtUsd}
          positiveColor={T.blue}
          negativeColor={T.red}
          positiveText={T.blueText}
          negativeText={T.redText}
          estimate
          ariaLabel={takeaway}
          labelWidth={compact ? "minmax(96px, 170px)" : "minmax(110px, 240px)"}
          valueWidth="minmax(92px, 130px)"
        />
      ) : (
        <ModelPending title="Model pending" reason={TYPICAL_FAMILY.pendingReason[horizon]} ariaLabel={takeaway} />
      )}
    </ChartFigure>
  );
}

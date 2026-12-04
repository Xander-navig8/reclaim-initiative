import React from "react";
import { T } from "../styles/theme.js";
import { TYPICAL_FAMILY, ROLLUP_SOURCE, fmtUsd } from "../data/household-rollup.js";
import { getHorizon } from "./HorizonToggle.jsx";
import { ChartFigure, DivergingBars, ModelPending } from "./charts.jsx";

// Dec 2026 household rollup: the typical family's yearly change vs the CBO
// baseline at one horizon — taxes, wages, health and the net, with the
// model's range as a whisker. Years 1 and 5 are not modeled. Used on /impact
// (horizon toggle) and /analysis (Year 10 / Year 20 side by side).
export function typicalFamilyItems(horizon) {
  const h = TYPICAL_FAMILY.horizons[horizon];
  if (!h) return [];
  return [
    { label: "Federal taxes (FCT + Legacy-and-Floor Charge, after deductions)", value: h.taxes },
    { label: "After-tax wages", value: h.wages },
    { label: "Worker health premium", value: h.health },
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
  return `Typical family at ${hLong}: taxes ${fmtUsd(h.taxes)}, wages ${fmtUsd(h.wages)}, health ${fmtUsd(h.health)}, net ${fmtUsd(h.net)} a year (range ${fmtUsd(h.range[0])} to ${fmtUsd(h.range[1])}), 2026 dollars vs the CBO baseline [estimate]`;
}

export default function TypicalFamilyChart({ horizon, title, compact = false }) {
  const h = TYPICAL_FAMILY.horizons[horizon];
  const hLong = getHorizon(horizon).long;
  const items = typicalFamilyItems(horizon);
  const takeaway = typicalFamilyTakeaway(horizon);
  return (
    <ChartFigure
      title={title}
      source={`${ROLLUP_SOURCE}. Positive = better off; negative = worse off.`}
      estimate
      compact={compact}
      table={
        h
          ? {
              columns: ["Item", hLong, "Range (low)", "Range (high)"],
              rows: items.map((it) => [it.label, fmtUsd(it.value), it.range ? fmtUsd(it.range[0]) : null, it.range ? fmtUsd(it.range[1]) : null]),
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

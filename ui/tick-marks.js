// Ruler marks for the quota bars: a tick at every day boundary in a week and
// every week boundary in a month. Positions are fractions of the track height
// measured from the bottom, where a quota resets. A month is treated as thirty
// days, so its top week is a short one.
//
// This file is a plain script for the popover (global `tickFractions`) and a
// CommonJS module for `node --test` (see tick-marks.test.js).
function tickFractions(label) {
  const words = new Set(
    String(label ?? "")
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(Boolean),
  );
  // Labels are the only window information the popover gets. Besides the
  // obvious names, cover Claude's per-model week windows and day-count labels.
  const week = ["week", "weeks", "weekly", "wk", "7d", "opus", "sonnet"];
  const month = ["month", "months", "monthly", "mth", "30d"];
  if (week.some(word => words.has(word))) {
    return [1, 2, 3, 4, 5, 6].map(day => day / 7);
  }
  if (month.some(word => words.has(word))) {
    return [7, 14, 21, 28].map(day => day / 30);
  }
  return [];
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { tickFractions };
}

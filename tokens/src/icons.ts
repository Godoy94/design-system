import type { IconName } from "./types";

/** Stroke paths in a 24px grid. Drawn with round caps in each framework. */
export const iconPaths: Record<IconName, readonly string[]> = {
  plus: ["M12 5v14", "M5 12h14"],
  "arrow-right": ["M5 12h14", "m13 6 6 6-6 6"],
  search: ["M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16Z", "m21 21-4.3-4.3"],
  check: ["m5 12.5 4.2 4.5L19 7"],
  close: ["M6 6l12 12", "M18 6 6 18"],
  "chevron-down": ["m6 9 6 6 6-6"],
  "chevron-left": ["m15 6-6 6 6 6"],
  "chevron-right": ["m9 6 6 6-6 6"],
  info: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "M12 11v5", "M12 8h.01"],
  alert: [
    "M12 9v4",
    "M12 17h.01",
    "M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z",
  ],
  trash: ["M4 7h16", "M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2", "m6 7 1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13"],
  success: ["M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z", "m8 12.5 3 3 5.5-6.5"],
  user: ["M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z", "M5 20a7 7 0 0 1 14 0"],
};

export const spinnerPath = "M12 4a8 8 0 0 1 8 8";

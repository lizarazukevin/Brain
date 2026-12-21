/** Accent (`--aura`) color for an item, by company with a per-type fallback. */
import type { TimelineType } from "./types";

export const GLOW_BY_TYPE: Record<TimelineType, string> = {
  experience: "#d16834",
  project: "#ad8b5c",
  education: "#f5f5f0",
};

const GLOW_BY_EXPERIENCE: Record<string, string> = {
  aws: "#FF9900",
  rubrik: "#00B2A9",
  mitre: "#4285F4",
  codepath: "#00C385",
  "virginia tech": "#861F41",
  gitkord: "#5865f2",
  wakefield: "#4CBB17",
  "shpe @ virginia tech": "#72A9BE",
  "rocksat-x @ virginia tech": "#F3E81B",
  "health bridge": "#F30C0C",
  quri: "#0058FF",
  brain: "#d16834",
  "augmented reality transit": "#6BFD6B",
};

export const glowFor = (name: string, type: TimelineType) =>
  GLOW_BY_EXPERIENCE[name.toLowerCase()] ?? GLOW_BY_TYPE[type];

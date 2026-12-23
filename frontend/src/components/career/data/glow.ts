// Commented until I find a better way to use highlights
const GLOW_BY_EXPERIENCE: Record<string, string> = {
  // aws: "#FF9900",
  // rubrik: "#00B2A9",
  // mitre: "#4285F4",
  // codepath: "#00C385",
  // "virginia tech": "#861F41",
  // gitkord: "#5865f2",
  // wakefield: "#4CBB17",
  // "shpe @ virginia tech": "#72A9BE",
  // "rocksat-x @ virginia tech": "#F3E81B",
  // "health bridge": "#F30C0C",
  // quri: "#0058FF",
  // brain: "#d16834",
  // "augmented reality transit": "#6BFD6B",
};

export const glowFor = (name: string, fallback: string) =>
  GLOW_BY_EXPERIENCE[name.toLowerCase()] ?? fallback;

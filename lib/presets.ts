import { FilterState, Preset } from "@/types/activity";

export const DEFAULT_FILTERS: FilterState = {
  duration: 10,
  noise: "normal",
  mess: "medium",
  locations: [],
  stayInOneRoom: false,
  activePreset: null,
};

export const PRESETS: Preset[] = [
  {
    id: "on-a-call",
    label: "On a call",
    emoji: "📞",
    filterOverrides: {
      noise: "quiet",
      mess: "low",
      stayInOneRoom: true,
      activePreset: "on-a-call",
    },
    setupMaxSeconds: 30,
  },
  {
    id: "cooking",
    label: "Cooking",
    emoji: "🍳",
    filterOverrides: {
      mess: "low",
      stayInOneRoom: true,
      activePreset: "cooking",
    },
    setupMaxSeconds: 60,
  },
  {
    id: "in-public",
    label: "In public",
    emoji: "🏪",
    filterOverrides: {
      noise: "quiet",
      mess: "none",
      locations: ["public", "car"],
      activePreset: "in-public",
    },
  },
];

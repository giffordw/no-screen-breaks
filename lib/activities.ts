import { Activity, FilterState } from "@/types/activity";
import { PRESETS } from "@/lib/presets";

const MESS_RANK: Record<string, number> = { none: 0, low: 1, medium: 2 };

export function filterActivities(
  activities: Activity[],
  filters: FilterState
): Activity[] {
  const preset = filters.activePreset
    ? PRESETS.find((p) => p.id === filters.activePreset)
    : null;

  return activities.filter((a) => {
    if (a.independence < 2) return false;
    if (!a.supported_durations.includes(filters.duration)) return false;
    if (filters.noise === "quiet" && a.noise_level !== "quiet") return false;
    if ((MESS_RANK[a.mess_level] ?? 0) > (MESS_RANK[filters.mess] ?? 2)) return false;
    if (filters.locations.length > 0) {
      if (!filters.locations.some((loc) => a.locations.includes(loc))) return false;
    }
    if (filters.stayInOneRoom && !a.stay_in_one_room_ok) return false;
    if (preset?.setupMaxSeconds !== undefined) {
      if (a.setup_time_seconds > preset.setupMaxSeconds) return false;
    }
    return true;
  });
}

export function scoreActivity(
  activity: Activity,
  tagPreferences: Record<string, number>,
  recentHistory: string[],
  doNotShow: string[],
  activePreset: FilterState["activePreset"]
): number {
  let score = 0;
  if (doNotShow.includes(activity.id)) score -= 100;
  if (recentHistory.slice(-10).includes(activity.id)) score -= 10;
  for (const tag of activity.tags) {
    score += (tagPreferences[tag] ?? 0) * 2;
  }
  if (activePreset === "cooking" && activity.tags.includes("stealth-clean")) {
    score += 1;
  }
  return score;
}

export function pickActivity(
  activities: Activity[],
  filters: FilterState,
  tagPreferences: Record<string, number>,
  recentHistory: string[],
  doNotShow: string[],
  excludeIds: string[] = []
): Activity | null {
  const filtered = filterActivities(activities, filters).filter(
    (a) => !excludeIds.includes(a.id)
  );
  if (filtered.length === 0) return null;

  const scored = filtered
    .map((a) => ({
      activity: a,
      score: scoreActivity(a, tagPreferences, recentHistory, doNotShow, filters.activePreset),
    }))
    .filter((s) => s.score > -50)
    .sort((a, b) => b.score - a.score);

  if (scored.length === 0) return filtered[Math.floor(Math.random() * filtered.length)];

  const maxScore = scored[0].score;
  const tied = scored.filter((s) => s.score === maxScore);
  return tied[Math.floor(Math.random() * tied.length)].activity;
}

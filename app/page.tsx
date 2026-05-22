"use client";

import { useRouter } from "next/navigation";
import { useActivities } from "@/hooks/useActivities";
import { useFilters } from "@/hooks/useFilters";
import { pickActivity } from "@/lib/activities";
import { PRESETS } from "@/lib/presets";
import {
  getRecentHistory,
  getTagPreferences,
  getDoNotShow,
  addToRecentHistory,
} from "@/lib/localStorage";
import { Chip } from "@/components/ui/Chip";
import { Toggle } from "@/components/ui/Toggle";
import { useState } from "react";

const DURATIONS = [5, 10, 15, 20] as const;
const NOISE_OPTIONS = [
  { value: "quiet" as const, label: "Quiet" },
  { value: "normal" as const, label: "Normal" },
];
const MESS_OPTIONS = [
  { value: "none" as const, label: "None" },
  { value: "low" as const, label: "Low" },
  { value: "medium" as const, label: "Medium" },
];
const LOCATIONS = [
  { value: "couch", label: "Couch" },
  { value: "table", label: "Table" },
  { value: "floor", label: "Floor" },
  { value: "bedroom", label: "Bedroom" },
  { value: "outside", label: "Outside" },
  { value: "car", label: "Car" },
  { value: "public", label: "Public" },
];

export default function HomePage() {
  const router = useRouter();
  const { activities, loading, error } = useActivities();
  const { filters, setFilter, applyPreset, toggleLocation } = useFilters();
  const [noMatch, setNoMatch] = useState(false);

  function handleBreak() {
    const history = getRecentHistory();
    const prefs = getTagPreferences();
    const doNotShow = getDoNotShow();
    const activity = pickActivity(activities, filters, prefs, history, doNotShow);
    if (!activity) {
      setNoMatch(true);
      return;
    }
    setNoMatch(false);
    addToRecentHistory(activity.id);
    router.push(`/activity?id=${activity.id}&duration=${filters.duration}`);
  }

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">I need a break</h1>
        <p className="text-gray-500 text-sm mt-1">
          Screen-free missions your kid can do mostly alone.
        </p>
      </div>

      {/* Presets */}
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
          Quick presets
        </p>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((preset) => (
            <Chip
              key={preset.id}
              label={preset.label}
              emoji={preset.emoji}
              selected={filters.activePreset === preset.id}
              onClick={() =>
                applyPreset(filters.activePreset === preset.id ? null : preset.id)
              }
              variant="preset"
            />
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
          Filters
        </p>

        <div className="space-y-1.5">
          <p className="text-sm font-medium text-gray-700">How long?</p>
          <div className="flex gap-2">
            {DURATIONS.map((d) => (
              <Chip
                key={d}
                label={`${d}m`}
                selected={filters.duration === d}
                onClick={() => setFilter("duration", d)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-sm font-medium text-gray-700">Noise okay?</p>
          <div className="flex gap-2">
            {NOISE_OPTIONS.map((opt) => (
              <Chip
                key={opt.value}
                label={opt.label}
                selected={filters.noise === opt.value}
                onClick={() => setFilter("noise", opt.value)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-sm font-medium text-gray-700">Mess okay?</p>
          <div className="flex gap-2">
            {MESS_OPTIONS.map((opt) => (
              <Chip
                key={opt.value}
                label={opt.label}
                selected={filters.mess === opt.value}
                onClick={() => setFilter("mess", opt.value)}
              />
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <p className="text-sm font-medium text-gray-700">Where are you?</p>
          <div className="flex flex-wrap gap-2">
            {LOCATIONS.map((loc) => (
              <Chip
                key={loc.value}
                label={loc.label}
                selected={filters.locations.includes(loc.value)}
                onClick={() => toggleLocation(loc.value)}
                variant="location"
              />
            ))}
          </div>
        </div>

        <Toggle
          label="Stay in one room"
          checked={filters.stayInOneRoom}
          onChange={(v) => setFilter("stayInOneRoom", v)}
        />
      </div>

      {error && (
        <p className="text-sm text-red-500 bg-red-50 rounded-lg p-3">{error}</p>
      )}
      {noMatch && (
        <p className="text-sm text-amber-700 bg-amber-50 rounded-lg p-3">
          No activities match those filters — try loosening the mess or noise settings.
        </p>
      )}

      <button
        type="button"
        onClick={handleBreak}
        disabled={loading}
        className="w-full py-4 rounded-2xl bg-indigo-600 text-white text-lg font-bold shadow-md hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Loading…" : "I need a break"}
      </button>
    </div>
  );
}

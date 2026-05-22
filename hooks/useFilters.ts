"use client";

import { useState } from "react";
import { FilterState, Preset } from "@/types/activity";
import { DEFAULT_FILTERS, PRESETS } from "@/lib/presets";

export function useFilters() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  function setFilter<K extends keyof FilterState>(key: K, value: FilterState[K]) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  function applyPreset(presetId: Preset["id"] | null) {
    if (!presetId) {
      setFilters(DEFAULT_FILTERS);
      return;
    }
    const preset = PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setFilters({ ...DEFAULT_FILTERS, ...preset.filterOverrides });
  }

  function resetFilters() {
    setFilters(DEFAULT_FILTERS);
  }

  function toggleLocation(location: string) {
    setFilters((prev) => {
      const has = prev.locations.includes(location);
      return {
        ...prev,
        locations: has
          ? prev.locations.filter((l) => l !== location)
          : [...prev.locations, location],
        activePreset: null,
      };
    });
  }

  return { filters, setFilter, applyPreset, resetFilters, toggleLocation };
}

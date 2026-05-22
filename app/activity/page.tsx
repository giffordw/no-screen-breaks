"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useActivities } from "@/hooks/useActivities";
import { ActivityCard } from "@/components/ui/ActivityCard";
import { pickActivity } from "@/lib/activities";
import { DEFAULT_FILTERS } from "@/lib/presets";
import {
  isFavorite,
  toggleFavorite,
  incrementTagPreference,
  decrementTagPreference,
  addToDoNotShow,
  addToRecentHistory,
  getRecentHistory,
  getTagPreferences,
  getDoNotShow,
} from "@/lib/localStorage";

function ActivityPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const durationParam = searchParams.get("duration");
  const duration = (durationParam ? parseInt(durationParam) : 10) as 5 | 10 | 15 | 20;

  const { activities, loading } = useActivities();
  const [favorited, setFavorited] = useState(false);
  const [swapExclusions, setSwapExclusions] = useState<string[]>([]);

  const activity = activities.find((a) => a.id === id) ?? null;

  useEffect(() => {
    if (id) setFavorited(isFavorite(id));
  }, [id]);

  useEffect(() => {
    if (id) setSwapExclusions([id]);
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-40 text-gray-400 text-sm">
        Loading…
      </div>
    );
  }

  if (!activity) {
    return (
      <div className="text-center py-16 space-y-3">
        <p className="text-gray-500">Activity not found.</p>
        <Link href="/" className="text-indigo-600 font-medium text-sm">
          ← Back home
        </Link>
      </div>
    );
  }

  function handleToggleFavorite() {
    if (!activity) return;
    toggleFavorite(activity.id);
    setFavorited(isFavorite(activity.id));
  }

  function handleWorked() {
    if (!activity) return;
    incrementTagPreference(activity.tags);
    router.push("/");
  }

  function handleNotForUs() {
    if (!activity) return;
    decrementTagPreference(activity.tags);
    addToDoNotShow(activity.id);
    router.push("/");
  }

  function handleSwap() {
    if (!activity) return;
    const newExclusions = [...swapExclusions, activity.id];
    setSwapExclusions(newExclusions);

    const history = getRecentHistory();
    const prefs = getTagPreferences();
    const doNotShow = getDoNotShow();
    const next = pickActivity(
      activities,
      { ...DEFAULT_FILTERS, duration },
      prefs,
      history,
      doNotShow,
      newExclusions
    );

    if (!next) {
      router.push("/?noMatch=1");
      return;
    }
    addToRecentHistory(next.id);
    router.push(`/activity?id=${next.id}&duration=${duration}`);
  }

  return (
    <div className="space-y-4">
      <Link href="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700">
        ← Back
      </Link>
      <ActivityCard
        activity={activity}
        selectedDuration={duration}
        onSwap={handleSwap}
        onWorked={handleWorked}
        onNotForUs={handleNotForUs}
        isFavorited={favorited}
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
}

export default function ActivityPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-40 text-gray-400 text-sm">
          Loading…
        </div>
      }
    >
      <ActivityPageInner />
    </Suspense>
  );
}

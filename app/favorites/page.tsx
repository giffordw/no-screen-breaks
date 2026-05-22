"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useActivities } from "@/hooks/useActivities";
import { getFavorites, toggleFavorite } from "@/lib/localStorage";
import { Activity } from "@/types/activity";
import { DEFAULT_FILTERS } from "@/lib/presets";

export default function FavoritesPage() {
  const router = useRouter();
  const { activities, loading } = useActivities();
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    setFavoriteIds(getFavorites());
  }, []);

  const favorited: Activity[] = favoriteIds
    .map((id) => activities.find((a) => a.id === id))
    .filter(Boolean) as Activity[];

  function handleRemove(id: string) {
    toggleFavorite(id);
    setFavoriteIds(getFavorites());
  }

  function handleUseNow(id: string) {
    router.push(`/activity?id=${id}&duration=${DEFAULT_FILTERS.duration}`);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-40 text-gray-400 text-sm">
        Loading…
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">Favorites</h1>
        <Link href="/" className="text-sm text-indigo-600 font-medium">
          ← Home
        </Link>
      </div>

      {favorited.length === 0 ? (
        <div className="text-center py-16 space-y-2">
          <p className="text-gray-400 text-4xl">♡</p>
          <p className="text-gray-500 text-sm">No favorites yet.</p>
          <p className="text-gray-400 text-sm">
            Head back and tap the heart on an activity you like.
          </p>
          <Link href="/" className="inline-block mt-2 text-indigo-600 font-medium text-sm">
            Find an activity
          </Link>
        </div>
      ) : (
        <ul className="space-y-3">
          {favorited.map((activity) => (
            <li
              key={activity.id}
              className="border border-gray-200 rounded-xl p-4 space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-semibold text-gray-900">{activity.title}</h2>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {activity.supported_durations.map((d) => (
                      <span
                        key={d}
                        className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600"
                      >
                        {d}m
                      </span>
                    ))}
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                      {activity.noise_level === "quiet" ? "🤫 Quiet" : "🔊 Normal"}
                    </span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-500">
                      {activity.mess_level === "none"
                        ? "✨ No mess"
                        : activity.mess_level === "low"
                        ? "🧹 Low mess"
                        : "💧 Some mess"}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleUseNow(activity.id)}
                  className="flex-1 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors"
                >
                  Use now
                </button>
                <button
                  type="button"
                  onClick={() => handleRemove(activity.id)}
                  className="px-4 py-2 rounded-lg border border-gray-200 text-sm text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

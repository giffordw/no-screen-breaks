"use client";

import { useState } from "react";
import { Activity } from "@/types/activity";
import { Timer } from "./Timer";
import { FavoriteButton } from "./FavoriteButton";

type ActivityCardProps = {
  activity: Activity;
  selectedDuration: number;
  onSwap: () => void;
  onWorked: () => void;
  onNotForUs: () => void;
  isFavorited: boolean;
  onToggleFavorite: () => void;
};

const NOISE_LABELS: Record<string, string> = { quiet: "🤫 Quiet", normal: "🔊 Normal" };
const MESS_LABELS: Record<string, string> = { none: "✨ No mess", low: "🧹 Low mess", medium: "💧 Some mess" };

export function ActivityCard({
  activity,
  selectedDuration,
  onSwap,
  onWorked,
  onNotForUs,
  isFavorited,
  onToggleFavorite,
}: ActivityCardProps) {
  const [showFallback, setShowFallback] = useState(false);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <h1 className="text-2xl font-bold text-gray-900">{activity.title}</h1>
        <FavoriteButton isFavorited={isFavorited} onToggle={onToggleFavorite} />
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2">
        <span className="text-xs px-2 py-1 rounded-full bg-indigo-100 text-indigo-700 font-medium">
          ⏱ {selectedDuration} min
        </span>
        <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 font-medium">
          {NOISE_LABELS[activity.noise_level]}
        </span>
        <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 font-medium">
          {MESS_LABELS[activity.mess_level]}
        </span>
        {activity.setup_time_seconds > 0 && (
          <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-700 font-medium">
            {activity.setup_time_seconds}s setup
          </span>
        )}
      </div>

      {/* Parent Script */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-indigo-400 mb-1">
          Say this to your kid
        </p>
        <p className="text-gray-800 italic leading-relaxed">"{activity.parent_script}"</p>
      </div>

      {/* Setup steps */}
      {activity.prep_steps_for_parent.length > 0 && (
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
            Quick setup (you)
          </p>
          <ol className="space-y-1">
            {activity.prep_steps_for_parent.map((step, i) => (
              <li key={i} className="flex gap-2 text-sm text-gray-700">
                <span className="font-bold text-indigo-500 shrink-0">{i + 1}.</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Kid steps */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">
          Kid steps
        </p>
        <ol className="space-y-2">
          {activity.kid_steps.map((step, i) => (
            <li key={i} className="flex gap-3 text-sm text-gray-700">
              <span className="w-5 h-5 rounded-full bg-indigo-100 text-indigo-600 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      {/* Timer */}
      <Timer durationMinutes={selectedDuration} />

      {/* Fallback */}
      {activity.fallback_if_stuck.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setShowFallback((s) => !s)}
            className="text-sm text-gray-500 underline decoration-dotted"
          >
            {showFallback ? "Hide" : "My kid is stuck →"}
          </button>
          {showFallback && (
            <div className="mt-2 bg-amber-50 border border-amber-100 rounded-lg p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-500 mb-1">
                Try this
              </p>
              {activity.fallback_if_stuck.map((hint, i) => (
                <p key={i} className="text-sm text-gray-700">
                  {hint}
                </p>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-2 border-t border-gray-100">
        <button
          type="button"
          onClick={onSwap}
          className="flex-1 py-3 rounded-xl border border-gray-300 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
        >
          Not this one
        </button>
        <button
          type="button"
          onClick={onWorked}
          className="flex-1 py-3 rounded-xl bg-green-500 text-white text-sm font-semibold hover:bg-green-600 transition-colors"
        >
          Worked! 👍
        </button>
        <button
          type="button"
          onClick={onNotForUs}
          className="flex-1 py-3 rounded-xl bg-gray-100 text-gray-600 text-sm font-semibold hover:bg-gray-200 transition-colors"
        >
          Not for us
        </button>
      </div>
    </div>
  );
}

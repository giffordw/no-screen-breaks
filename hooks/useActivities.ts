"use client";

import { useState, useEffect } from "react";
import { Activity, ActivitiesFileSchema } from "@/types/activity";

export function useActivities() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/activities.json")
      .then((res) => res.json())
      .then((data) => {
        const parsed = ActivitiesFileSchema.safeParse(data);
        if (!parsed.success) {
          setError("Activity data is invalid.");
        } else {
          setActivities(parsed.data.activities);
        }
      })
      .catch(() => setError("Failed to load activities."))
      .finally(() => setLoading(false));
  }, []);

  return { activities, loading, error };
}

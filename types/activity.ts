import { z } from "zod";

export const ActivitySchema = z.object({
  id: z.string(),
  title: z.string(),
  ages: z.array(z.number()),
  independence: z.union([z.literal(1), z.literal(2), z.literal(3)]),
  setup_time_seconds: z.number(),
  supported_durations: z.array(z.union([z.literal(5), z.literal(10), z.literal(15), z.literal(20)])),
  noise_level: z.union([z.literal("quiet"), z.literal("normal")]),
  mess_level: z.union([z.literal("none"), z.literal("low"), z.literal("medium")]),
  locations: z.array(z.string()),
  stay_in_one_room_ok: z.boolean(),
  materials: z.array(z.string()),
  parent_script: z.string(),
  prep_steps_for_parent: z.array(z.string()).max(2),
  kid_steps: z.array(z.string()).min(3).max(6),
  fallback_if_stuck: z.array(z.string()),
  tags: z.array(z.string()),
  safety_flags: z.array(z.string()),
});

export const ActivitiesFileSchema = z.object({
  activities: z.array(ActivitySchema),
});

export type Activity = z.infer<typeof ActivitySchema>;

export type FilterState = {
  duration: 5 | 10 | 15 | 20;
  noise: "quiet" | "normal";
  mess: "none" | "low" | "medium";
  locations: string[];
  stayInOneRoom: boolean;
  activePreset: "on-a-call" | "cooking" | "in-public" | null;
};

export type Preset = {
  id: "on-a-call" | "cooking" | "in-public";
  label: string;
  emoji: string;
  filterOverrides: Partial<FilterState>;
  setupMaxSeconds?: number;
};

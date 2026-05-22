import { readFileSync } from "fs";
import { join } from "path";
import { ActivitiesFileSchema } from "../types/activity";

const filePath = join(process.cwd(), "public", "activities.json");
const raw = JSON.parse(readFileSync(filePath, "utf-8"));
const result = ActivitiesFileSchema.safeParse(raw);

if (!result.success) {
  console.error("❌ Validation failed:");
  for (const issue of result.error.issues) {
    console.error(` - ${issue.path.join(".")}: ${issue.message}`);
  }
  process.exit(1);
} else {
  console.log(`✅ All ${result.data.activities.length} activities valid.`);
}

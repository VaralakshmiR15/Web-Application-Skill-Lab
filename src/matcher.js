import { hustles } from "./hustles.js";

export function matchHustles(selectedSkills, weeklyHours) {
  if (!(selectedSkills instanceof Set)) {
    throw new TypeError("Selected skills must be a Set.");
  }
  if (!Number.isInteger(weeklyHours) || weeklyHours < 1 || weeklyHours > 25) {
    throw new RangeError("Weekly hours must be an integer from 1 to 25.");
  }

  return hustles
    .map((hustle) => {
      const overlap = hustle.skills.filter((skill) => selectedSkills.has(skill)).length;
      const score = Math.round((overlap / hustle.skills.length) * 70 + 30);
      return { ...hustle, score, overlap };
    })
    .filter((hustle) => hustle.overlap > 0 && weeklyHours >= hustle.minHours && weeklyHours <= hustle.maxHours)
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
}

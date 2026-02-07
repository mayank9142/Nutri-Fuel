import { Badge, StreakData } from "./types";

const ALL_BADGES: Badge[] = [
  { id: "streak_3", name: "Getting Started", emoji: "🌱", description: "3-day streak" },
  { id: "streak_7", name: "One Week Strong", emoji: "🔥", description: "7-day streak" },
  { id: "streak_14", name: "Two Week Warrior", emoji: "⚡", description: "14-day streak" },
  { id: "streak_30", name: "Monthly Master", emoji: "🏆", description: "30-day streak" },
  { id: "streak_60", name: "Unstoppable", emoji: "💎", description: "60-day streak" },
  { id: "streak_100", name: "Century Club", emoji: "👑", description: "100-day streak" },
];

export function getDefaultStreakData(): StreakData {
  return {
    currentStreak: 0,
    longestStreak: 0,
    completedDates: [],
    badges: [],
  };
}

export function markDayCompleted(streak: StreakData): StreakData {
  const today = new Date().toISOString().split("T")[0];
  if (streak.completedDates.includes(today)) return streak;

  const newDates = [...streak.completedDates, today].sort();
  const newStreak = calculateStreak(newDates);
  const longestStreak = Math.max(streak.longestStreak, newStreak);
  const badges = computeBadges(longestStreak);

  return {
    currentStreak: newStreak,
    longestStreak,
    completedDates: newDates,
    badges,
  };
}

export function isTodayCompleted(streak: StreakData): boolean {
  const today = new Date().toISOString().split("T")[0];
  return streak.completedDates.includes(today);
}

function calculateStreak(dates: string[]): number {
  if (dates.length === 0) return 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let streak = 0;
  let checkDate = new Date(today);

  while (true) {
    const dateStr = checkDate.toISOString().split("T")[0];
    if (dates.includes(dateStr)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

function computeBadges(longestStreak: number): Badge[] {
  return ALL_BADGES.filter(b => {
    const required = parseInt(b.id.split("_")[1]);
    return longestStreak >= required;
  }).map(b => ({
    ...b,
    unlockedAt: new Date().toISOString(),
  }));
}

export { ALL_BADGES };

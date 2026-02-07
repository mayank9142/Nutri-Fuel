import { motion } from "framer-motion";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";
import { ALL_BADGES } from "@/lib/streakData";
import { Flame, Trophy, Check, Star, Lock } from "lucide-react";

export default function StreakTracker() {
  const { streakData, markTodayCompleted, isTodayDone } = useUser();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl p-5 shadow-card border border-border/50"
    >
      <h2 className="font-display font-bold text-card-foreground mb-4 flex items-center gap-2">
        <Flame className="w-5 h-5 text-accent" />
        Streak & Consistency
      </h2>

      {/* Current streak display */}
      <div className="flex items-center justify-between mb-5">
        <div className="text-center flex-1">
          <div className="text-4xl font-black font-display text-accent">{streakData.currentStreak}</div>
          <p className="text-xs text-muted-foreground mt-1">Current Streak</p>
        </div>
        <div className="w-px h-12 bg-border" />
        <div className="text-center flex-1">
          <div className="text-4xl font-black font-display text-primary">{streakData.longestStreak}</div>
          <p className="text-xs text-muted-foreground mt-1">Best Streak</p>
        </div>
      </div>

      {/* Mark today button */}
      <Button
        variant={isTodayDone ? "soft" : "hero"}
        onClick={markTodayCompleted}
        disabled={isTodayDone}
        className="w-full rounded-xl mb-5"
      >
        {isTodayDone ? (
          <><Check className="w-4 h-4 mr-2" /> Today Completed ✅</>
        ) : (
          <><Star className="w-4 h-4 mr-2" /> Mark Today as Completed</>
        )}
      </Button>

      {/* Badges */}
      <div>
        <h3 className="text-sm font-display font-bold text-card-foreground mb-3 flex items-center gap-1">
          <Trophy className="w-4 h-4 text-warning" /> Badges
        </h3>
        <div className="grid grid-cols-3 gap-2">
          {ALL_BADGES.map(badge => {
            const unlocked = streakData.badges.some(b => b.id === badge.id);
            return (
              <div
                key={badge.id}
                className={`text-center p-3 rounded-xl border transition-all ${
                  unlocked
                    ? "bg-warning/10 border-warning/30"
                    : "bg-muted/30 border-transparent opacity-50"
                }`}
              >
                <span className="text-2xl block mb-1">
                  {unlocked ? badge.emoji : <Lock className="w-5 h-5 mx-auto text-muted-foreground" />}
                </span>
                <p className="text-[10px] font-bold text-card-foreground">{badge.name}</p>
                <p className="text-[9px] text-muted-foreground">{badge.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { pickRandomCheatSnack } from "@/lib/cheatDayData";
import { Cookie, Check, Sparkles } from "lucide-react";
import { useState } from "react";

interface CheatSnackCardProps {
  isCheatDay: boolean;
  cheatUsedThisWeek: boolean;
  onAddCheatSnack: () => void;
}

export default function CheatSnackCard({ isCheatDay, cheatUsedThisWeek, onAddCheatSnack }: CheatSnackCardProps) {
  const [cheatSnack] = useState(() => pickRandomCheatSnack());

  if (isCheatDay) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card rounded-2xl p-5 shadow-card border border-accent/20"
      >
        <div className="flex items-center gap-2 mb-3">
          <Cookie className="w-5 h-5 text-accent" />
          <h3 className="font-display font-bold text-card-foreground">Cheat Snack Added! 🎉</h3>
        </div>
        <div className="bg-accent/5 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-3xl">{cheatSnack.emoji}</span>
            <div>
              <h4 className="font-display font-bold text-card-foreground text-sm">{cheatSnack.name}</h4>
              <p className="text-xs text-muted-foreground mt-1">{cheatSnack.reason}</p>
              <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
                <span>{cheatSnack.calories} cal</span>
                <span>P: {cheatSnack.protein}g</span>
                <span>C: {cheatSnack.carbs}g</span>
                <span>F: {cheatSnack.fat}g</span>
              </div>
            </div>
          </div>
        </div>
        <p className="text-[11px] text-muted-foreground mt-3 flex items-center gap-1">
          <Sparkles className="w-3 h-3" />
          AI picked a healthier alternative for your craving
        </p>
      </motion.div>
    );
  }

  return (
    <div className="bg-card rounded-2xl p-5 shadow-card border border-border/50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Cookie className="w-5 h-5 text-accent" />
          <div>
            <h3 className="font-display font-bold text-card-foreground text-sm">Cheat Snack</h3>
            <p className="text-[11px] text-muted-foreground">
              {cheatUsedThisWeek ? "Already used this week" : "Add a healthy treat once per week"}
            </p>
          </div>
        </div>
        <Button
          variant="soft"
          size="sm"
          onClick={onAddCheatSnack}
          disabled={cheatUsedThisWeek}
          className="rounded-full text-xs"
        >
          {cheatUsedThisWeek ? (
            <><Check className="w-3 h-3 mr-1" /> Used</>
          ) : (
            <><Cookie className="w-3 h-3 mr-1" /> Add Treat</>
          )}
        </Button>
      </div>
    </div>
  );
}

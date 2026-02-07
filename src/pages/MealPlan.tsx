import { useState } from "react";
import { motion } from "framer-motion";
import { useUser } from "@/context/UserContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import MealCard from "@/components/MealCard";
import MacroBar from "@/components/MacroBar";
import WorkoutCard from "@/components/WorkoutCard";
import CheatSnackCard from "@/components/CheatSnackCard";
import { swapMeal, DAYS } from "@/lib/mealData";
import {
  RefreshCw, Calendar, Flame, Zap, SkipForward, RotateCcw, Dumbbell, Cookie
} from "lucide-react";

export default function MealPlan() {
  const { profile, weeklyPlan, setWeeklyPlan, regeneratePlan, cheatDayUsedThisWeek, setCheatDayUsedThisWeek } = useUser();
  const navigate = useNavigate();
  const [selectedDay, setSelectedDay] = useState(0);

  if (!profile || !weeklyPlan) {
    return (
      <div className="container px-4 py-16 text-center">
        <div className="text-6xl mb-4">🥗</div>
        <h2 className="font-display text-2xl font-black text-foreground mb-2">No Plan Yet</h2>
        <p className="text-muted-foreground mb-6">Complete the onboarding to get your personalized plan.</p>
        <Button variant="hero" onClick={() => navigate("/onboarding")} className="rounded-full px-8">
          Get Started
        </Button>
      </div>
    );
  }

  const day = weeklyPlan.days[selectedDay];

  const handleSwap = (mealIndex: number) => {
    const newPlan = swapMeal(weeklyPlan, selectedDay, mealIndex, profile);
    setWeeklyPlan(newPlan);
  };

  const handleSkipDay = () => {
    const newDays = [...weeklyPlan.days];
    newDays[selectedDay] = { ...newDays[selectedDay], skipped: !newDays[selectedDay].skipped };
    setWeeklyPlan({ ...weeklyPlan, days: newDays });
  };

  const handleAddCheatSnack = () => {
    if (cheatDayUsedThisWeek) return;
    const newDays = [...weeklyPlan.days];
    newDays[selectedDay] = { ...newDays[selectedDay], cheatSnack: true };
    setWeeklyPlan({ ...weeklyPlan, days: newDays });
    setCheatDayUsedThisWeek(true);
  };

  return (
    <div className="container px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-black text-foreground">Your Meal Plan</h1>
          <p className="text-sm text-muted-foreground">
            Target: <span className="font-bold text-primary">{weeklyPlan.targetCalories} cal/day</span>
            {profile.dietMode !== "balanced" && (
              <span className="ml-2 text-xs bg-accent/10 text-accent px-2 py-0.5 rounded-full font-medium">
                {profile.dietMode === "high_protein" ? "🥩 High Protein" : "🥑 Keto"}
              </span>
            )}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="soft" size="sm" onClick={regeneratePlan} className="rounded-full">
            <RefreshCw className="w-3.5 h-3.5 mr-1" /> New Plan
          </Button>
        </div>
      </div>

      {/* Day selector */}
      <div className="flex gap-1.5 overflow-x-auto pb-3 mb-6 scrollbar-hide">
        {DAYS.map((dayName, i) => {
          const isActive = selectedDay === i;
          const isSkipped = weeklyPlan.days[i].skipped;
          return (
            <button
              key={dayName}
              onClick={() => setSelectedDay(i)}
              className={`relative flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "gradient-hero text-primary-foreground shadow-hero"
                  : isSkipped
                  ? "bg-muted/50 text-muted-foreground line-through"
                  : "bg-card text-card-foreground border border-border/50 hover:bg-muted/50"
              }`}
            >
              {dayName.slice(0, 3)}
            </button>
          );
        })}
      </div>

      {day.skipped ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-card rounded-2xl p-8 text-center shadow-card border border-border/50"
        >
          <div className="text-5xl mb-3">⏭️</div>
          <h3 className="font-display font-bold text-lg text-card-foreground mb-2">Day Skipped</h3>
          <p className="text-sm text-muted-foreground mb-4">
            This day has been skipped. Future meals are auto-adjusted.
          </p>
          <Button variant="soft" onClick={handleSkipDay} className="rounded-full">
            <RotateCcw className="w-4 h-4 mr-1" /> Unskip Day
          </Button>
        </motion.div>
      ) : (
        <>
          {/* Daily summary */}
          <motion.div
            key={`summary-${selectedDay}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-2xl p-5 shadow-card border border-border/50 mb-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" />
                <h2 className="font-display font-bold text-card-foreground">{day.day}'s Summary</h2>
              </div>
              <Button variant="ghost" size="sm" onClick={handleSkipDay} className="text-xs text-muted-foreground">
                <SkipForward className="w-3 h-3 mr-1" /> Skip Day
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-muted/30 rounded-xl p-3 text-center">
                <Flame className="w-5 h-5 text-accent mx-auto mb-1" />
                <p className="text-xl font-bold text-card-foreground">{day.totalCalories}</p>
                <p className="text-[10px] text-muted-foreground">Calories</p>
              </div>
              <div className="bg-muted/30 rounded-xl p-3 text-center">
                <Zap className="w-5 h-5 text-primary mx-auto mb-1" />
                <p className="text-xl font-bold text-card-foreground">{day.totalProtein}g</p>
                <p className="text-[10px] text-muted-foreground">Protein</p>
              </div>
            </div>

            <div className="space-y-3">
              <MacroBar label="Calories" current={day.totalCalories} target={weeklyPlan.targetCalories} color="bg-accent" unit=" cal" />
              <MacroBar label="Protein" current={day.totalProtein} target={Math.round(weeklyPlan.targetCalories * 0.25 / 4)} color="bg-primary" />
              <MacroBar label="Carbs" current={day.totalCarbs} target={Math.round(weeklyPlan.targetCalories * 0.5 / 4)} color="bg-warning" />
              <MacroBar label="Fat" current={day.totalFat} target={Math.round(weeklyPlan.targetCalories * 0.25 / 9)} color="bg-info" />
            </div>
          </motion.div>

          {/* Workout suggestion */}
          {day.workout && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-6"
            >
              <h3 className="font-display font-bold text-card-foreground mb-3 flex items-center gap-2">
                <Dumbbell className="w-4 h-4 text-primary" />
                Today's Workout
              </h3>
              <WorkoutCard workout={day.workout} />
            </motion.div>
          )}

          {/* Meal cards */}
          <div className="space-y-4">
            {day.meals.map((meal, i) => (
              <MealCard key={meal.id} meal={meal} index={i} onSwap={() => handleSwap(i)} />
            ))}
          </div>

          {/* Cheat Snack section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6"
          >
            <CheatSnackCard
              isCheatDay={day.cheatSnack || false}
              cheatUsedThisWeek={cheatDayUsedThisWeek}
              onAddCheatSnack={handleAddCheatSnack}
            />
          </motion.div>
        </>
      )}
    </div>
  );
}

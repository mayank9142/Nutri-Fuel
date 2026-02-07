import { useState } from "react";
import { motion } from "framer-motion";
import { useUser } from "@/context/UserContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import MacroBar from "@/components/MacroBar";
import StreakTracker from "@/components/StreakTracker";
import MacroCharts from "@/components/MacroCharts";
import { calcTargetCalories } from "@/lib/mealData";
import {
  BarChart3, Droplets, Plus, Minus, Scale, TrendingUp,
  RotateCcw, Flame, Zap, Target
} from "lucide-react";

export default function Dashboard() {
  const { profile, weeklyPlan, waterGlasses, setWaterGlasses, weightHistory, addWeightEntry, resetAll } = useUser();
  const navigate = useNavigate();
  const [newWeight, setNewWeight] = useState("");

  if (!profile || !weeklyPlan) {
    return (
      <div className="container px-4 py-16 text-center">
        <div className="text-6xl mb-4">📊</div>
        <h2 className="font-display text-2xl font-black text-foreground mb-2">No Data Yet</h2>
        <p className="text-muted-foreground mb-6">Complete onboarding to start tracking your progress.</p>
        <Button variant="hero" onClick={() => navigate("/onboarding")} className="rounded-full px-8">
          Get Started
        </Button>
      </div>
    );
  }

  const targetCal = calcTargetCalories(profile);
  const todayPlan = weeklyPlan.days[new Date().getDay() === 0 ? 6 : new Date().getDay() - 1];

  const weekAvgCal = Math.round(
    weeklyPlan.days.filter(d => !d.skipped).reduce((s, d) => s + d.totalCalories, 0) /
    weeklyPlan.days.filter(d => !d.skipped).length
  );

  const handleAddWeight = () => {
    const w = parseFloat(newWeight);
    if (w > 0) {
      addWeightEntry({ date: new Date().toISOString().split("T")[0], weight: w });
      setNewWeight("");
    }
  };

  return (
    <div className="container px-4 py-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-black text-foreground flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-primary" />
            Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">Track your nutrition journey</p>
        </div>
        <Button variant="ghost" size="sm" onClick={resetAll} className="text-xs text-destructive">
          <RotateCcw className="w-3 h-3 mr-1" /> Reset All
        </Button>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard icon={Flame} label="Today" value={`${todayPlan?.totalCalories || 0}`} sub="calories" color="bg-accent/10 text-accent" />
        <StatCard icon={Target} label="Target" value={`${targetCal}`} sub="cal/day" color="bg-primary/10 text-primary" />
        <StatCard icon={TrendingUp} label="Avg/week" value={`${weekAvgCal}`} sub="cal" color="bg-info/10 text-info" />
      </div>

      {/* Streak Tracker */}
      <StreakTracker />

      {/* Today's macros */}
      {todayPlan && !todayPlan.skipped && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-5 shadow-card border border-border/50"
        >
          <h2 className="font-display font-bold text-card-foreground mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary" />
            Today's Nutrition
          </h2>
          <div className="space-y-3">
            <MacroBar label="Calories" current={todayPlan.totalCalories} target={targetCal} color="bg-accent" unit=" cal" />
            <MacroBar label="Protein" current={todayPlan.totalProtein} target={Math.round(targetCal * 0.25 / 4)} color="bg-primary" />
            <MacroBar label="Carbs" current={todayPlan.totalCarbs} target={Math.round(targetCal * 0.5 / 4)} color="bg-warning" />
            <MacroBar label="Fat" current={todayPlan.totalFat} target={Math.round(targetCal * 0.25 / 9)} color="bg-info" />
          </div>
        </motion.div>
      )}

      {/* Macro Charts */}
      <MacroCharts />

      {/* Water tracker */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-2xl p-5 shadow-card border border-border/50"
      >
        <h2 className="font-display font-bold text-card-foreground mb-4 flex items-center gap-2">
          <Droplets className="w-4 h-4 text-info" />
          Water Intake
        </h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className={`w-6 h-10 rounded-lg transition-all duration-300 ${
                  i < waterGlasses ? "bg-info" : "bg-muted"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setWaterGlasses(Math.max(0, waterGlasses - 1))}
              className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-muted/80"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-display font-bold text-lg text-card-foreground w-8 text-center">
              {waterGlasses}
            </span>
            <button
              onClick={() => setWaterGlasses(Math.min(8, waterGlasses + 1))}
              className="w-8 h-8 rounded-full gradient-cool flex items-center justify-center text-primary-foreground"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-2">{waterGlasses}/8 glasses ({waterGlasses * 250}ml)</p>
      </motion.div>

      {/* Weight tracker */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-card rounded-2xl p-5 shadow-card border border-border/50"
      >
        <h2 className="font-display font-bold text-card-foreground mb-4 flex items-center gap-2">
          <Scale className="w-4 h-4 text-primary" />
          Weight Tracking
        </h2>
        <div className="flex gap-2 mb-4">
          <input
            type="number"
            placeholder="Enter weight (kg)"
            value={newWeight}
            onChange={e => setNewWeight(e.target.value)}
            className="flex-1 bg-muted/50 rounded-xl px-4 py-2.5 text-sm text-card-foreground placeholder:text-muted-foreground outline-none border border-border/50 focus:border-primary/50"
          />
          <Button variant="hero" onClick={handleAddWeight} className="rounded-xl px-4">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        {weightHistory.length > 0 ? (
          <div className="space-y-2">
            {weightHistory.slice(-5).reverse().map((entry, i) => (
              <div key={i} className="flex justify-between items-center text-sm bg-muted/30 rounded-lg px-3 py-2">
                <span className="text-muted-foreground">{entry.date}</span>
                <span className="font-bold text-card-foreground">{entry.weight} kg</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            No entries yet. Start tracking your weight above.
          </p>
        )}
      </motion.div>

      {/* Weekly overview */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-card rounded-2xl p-5 shadow-card border border-border/50"
      >
        <h2 className="font-display font-bold text-card-foreground mb-4">Weekly Calorie Overview</h2>
        <div className="flex items-end gap-2 h-32">
          {weeklyPlan.days.map((day, i) => {
            const pct = Math.min((day.totalCalories / targetCal) * 100, 120);
            const isOver = day.totalCalories > targetCal;
            return (
              <div key={day.day} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] font-medium text-muted-foreground">{day.totalCalories}</span>
                <div className="w-full bg-muted rounded-t-lg overflow-hidden" style={{ height: "80px" }}>
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${pct}%` }}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                    className={`w-full rounded-t-lg ${
                      day.skipped ? "bg-muted-foreground/30" :
                      isOver ? "bg-accent" : "gradient-hero"
                    }`}
                    style={{ marginTop: "auto" }}
                  />
                </div>
                <span className="text-[10px] font-medium text-muted-foreground">{day.day.slice(0, 2)}</span>
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-3 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full gradient-hero" /> On target</span>
          <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-accent" /> Over</span>
        </div>
      </motion.div>

      {/* Motivational nudge */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="gradient-hero rounded-2xl p-5 text-center"
      >
        <p className="text-primary-foreground font-display font-bold text-lg mb-1">
          💪 Keep Going!
        </p>
        <p className="text-primary-foreground/80 text-sm">
          Consistency is key. Every healthy meal is a step toward your goal.
        </p>
      </motion.div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, sub, color }: {
  icon: typeof Flame; label: string; value: string; sub: string; color: string;
}) {
  return (
    <div className="bg-card rounded-2xl p-4 shadow-card border border-border/50 text-center">
      <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center mx-auto mb-2`}>
        <Icon className="w-4 h-4" />
      </div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="font-display font-bold text-lg text-card-foreground">{value}</p>
      <p className="text-[10px] text-muted-foreground">{sub}</p>
    </div>
  );
}

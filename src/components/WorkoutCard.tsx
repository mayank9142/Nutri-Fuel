import { motion } from "framer-motion";
import { WorkoutSuggestion } from "@/lib/types";
import { Timer, Zap } from "lucide-react";

interface WorkoutCardProps {
  workout: WorkoutSuggestion;
}

export default function WorkoutCard({ workout }: WorkoutCardProps) {
  const intensityColors = {
    low: "bg-success/10 text-success",
    moderate: "bg-warning/10 text-warning",
    high: "bg-destructive/10 text-destructive",
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-card rounded-2xl p-5 shadow-card border border-border/50"
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl gradient-cool flex items-center justify-center text-2xl flex-shrink-0">
          {workout.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-display font-bold text-card-foreground">{workout.name}</h4>
          <p className="text-sm text-muted-foreground mt-1">{workout.description}</p>
          <div className="flex items-center gap-3 mt-3">
            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <Timer className="w-3.5 h-3.5" />
              {workout.duration}
            </span>
            <span className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium ${intensityColors[workout.intensity]}`}>
              <Zap className="w-3 h-3" />
              {workout.intensity.charAt(0).toUpperCase() + workout.intensity.slice(1)}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

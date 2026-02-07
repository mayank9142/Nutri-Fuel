import { motion } from "framer-motion";
import { Clock, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";
import { Meal } from "@/lib/types";
import { useState } from "react";

const typeColors: Record<string, string> = {
  breakfast: "bg-meal-breakfast/15 text-meal-breakfast border-meal-breakfast/30",
  lunch: "bg-meal-lunch/15 text-meal-lunch border-meal-lunch/30",
  dinner: "bg-meal-dinner/15 text-meal-dinner border-meal-dinner/30",
  snack: "bg-meal-snack/15 text-meal-snack border-meal-snack/30",
};

const typeBg: Record<string, string> = {
  breakfast: "from-meal-breakfast/5 to-transparent",
  lunch: "from-meal-lunch/5 to-transparent",
  dinner: "from-meal-dinner/5 to-transparent",
  snack: "from-meal-snack/5 to-transparent",
};

interface MealCardProps {
  meal: Meal;
  index: number;
  onSwap?: () => void;
}

export default function MealCard({ meal, index, onSwap }: MealCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className={`bg-card rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden border border-border/50 bg-gradient-to-br ${typeBg[meal.type]}`}
    >
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{meal.emoji}</span>
            <div>
              <span className={`inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full border ${typeColors[meal.type]} mb-1`}>
                {meal.type}
              </span>
              <h3 className="font-display font-bold text-sm leading-tight text-card-foreground">
                {meal.name}
              </h3>
            </div>
          </div>
          {onSwap && (
            <button
              onClick={onSwap}
              className="p-2 rounded-full hover:bg-muted transition-colors text-muted-foreground hover:text-primary"
              title="Swap meal"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Macros row */}
        <div className="flex items-center gap-3 text-xs mb-3">
          <MacroPill label="Cal" value={meal.calories} unit="" color="text-accent" />
          <MacroPill label="P" value={meal.protein} unit="g" color="text-primary" />
          <MacroPill label="C" value={meal.carbs} unit="g" color="text-warning" />
          <MacroPill label="F" value={meal.fat} unit="g" color="text-info" />
        </div>

        {/* Portion & cooking time */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
          <span>📏 {meal.portionSize}</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {meal.cookingTime} min
          </span>
        </div>

        {/* Reason */}
        <p className="text-xs text-muted-foreground italic bg-muted/50 rounded-lg p-2 mb-2">
          💡 {meal.reason}
        </p>

        {/* Expand toggle */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
        >
          {expanded ? "Hide details" : "View recipe & ingredients"}
          {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
        </button>

        {/* Expanded content */}
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-3 space-y-3"
          >
            <div>
              <h4 className="text-xs font-bold text-card-foreground mb-1">Ingredients</h4>
              <ul className="space-y-0.5">
                {meal.ingredients.map((ing, i) => (
                  <li key={i} className="text-xs text-muted-foreground flex justify-between">
                    <span>{ing.name}</span>
                    <span className="font-medium">{ing.quantity}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold text-card-foreground mb-1">Cooking Steps</h4>
              <ol className="space-y-1">
                {meal.cookingSteps.map((step, i) => (
                  <li key={i} className="text-xs text-muted-foreground flex gap-2">
                    <span className="font-bold text-primary">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

function MacroPill({ label, value, unit, color }: { label: string; value: number; unit: string; color: string }) {
  return (
    <div className="flex items-center gap-1">
      <span className="text-muted-foreground">{label}</span>
      <span className={`font-bold ${color}`}>{value}{unit}</span>
    </div>
  );
}

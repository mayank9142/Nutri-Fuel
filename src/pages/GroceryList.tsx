import { motion } from "framer-motion";
import { useUser } from "@/context/UserContext";
import { useNavigate } from "react-router-dom";
import { getGroceryList } from "@/lib/mealData";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Check, Download } from "lucide-react";
import { useState } from "react";

const categoryEmojis: Record<string, string> = {
  Grains: "🌾", Fruits: "🍎", Nuts: "🥜", Sweeteners: "🍯", Dairy: "🧀",
  Protein: "🥩", Vegetables: "🥕", Seasoning: "🧂", Oils: "🫒",
  Condiments: "🫙", Legumes: "🫘", Spices: "🌶️", Seeds: "🌱",
  Supplements: "💊", "Dried Fruits": "🍇",
};

export default function GroceryList() {
  const { weeklyPlan } = useUser();
  const navigate = useNavigate();
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());

  if (!weeklyPlan) {
    return (
      <div className="container px-4 py-16 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="font-display text-2xl font-black text-foreground mb-2">No Grocery List</h2>
        <p className="text-muted-foreground mb-6">Generate a meal plan first to see your grocery list.</p>
        <Button variant="hero" onClick={() => navigate("/onboarding")} className="rounded-full px-8">
          Get Started
        </Button>
      </div>
    );
  }

  const groceries = getGroceryList(weeklyPlan);
  const allItems = Object.values(groceries).flat();
  const totalItems = allItems.length;
  const checkedCount = checkedItems.size;

  const toggle = (name: string) => {
    setCheckedItems(prev => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  };

  const handleDownload = () => {
    let text = "🛒 Weekly Grocery List\n========================\n\n";
    Object.entries(groceries).forEach(([cat, items]) => {
      text += `${categoryEmojis[cat] || "📦"} ${cat}\n`;
      items.forEach(item => {
        text += `  • ${item.name} — ${item.quantity}\n`;
      });
      text += "\n";
    });
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "grocery-list.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-black text-foreground flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-primary" />
            Grocery List
          </h1>
          <p className="text-sm text-muted-foreground">
            {checkedCount}/{totalItems} items checked
          </p>
        </div>
        <Button variant="soft" size="sm" onClick={handleDownload} className="rounded-full">
          <Download className="w-3.5 h-3.5 mr-1" /> Download
        </Button>
      </div>

      {/* Progress */}
      <div className="h-2 bg-muted rounded-full overflow-hidden mb-6">
        <motion.div
          className="h-full gradient-hero rounded-full"
          animate={{ width: totalItems > 0 ? `${(checkedCount / totalItems) * 100}%` : "0%" }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* Categories */}
      <div className="space-y-4">
        {Object.entries(groceries).map(([category, items], catIdx) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: catIdx * 0.05 }}
            className="bg-card rounded-2xl shadow-card border border-border/50 overflow-hidden"
          >
            <div className="px-4 py-3 bg-muted/30 border-b border-border/50">
              <h3 className="font-display font-bold text-sm text-card-foreground flex items-center gap-2">
                <span>{categoryEmojis[category] || "📦"}</span>
                {category}
                <span className="text-xs font-normal text-muted-foreground">({items.length})</span>
              </h3>
            </div>
            <div className="divide-y divide-border/30">
              {items.map(item => {
                const isChecked = checkedItems.has(item.name);
                return (
                  <button
                    key={item.name}
                    onClick={() => toggle(item.name)}
                    className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/30 ${
                      isChecked ? "opacity-50" : ""
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                      isChecked
                        ? "bg-primary border-primary"
                        : "border-border"
                    }`}>
                      {isChecked && <Check className="w-3 h-3 text-primary-foreground" />}
                    </div>
                    <span className={`flex-1 text-sm ${isChecked ? "line-through text-muted-foreground" : "text-card-foreground"}`}>
                      {item.name}
                    </span>
                    <span className="text-xs text-muted-foreground">{item.quantity}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

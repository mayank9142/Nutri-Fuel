import { motion } from "framer-motion";
import { useUser } from "@/context/UserContext";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

export default function MacroCharts() {
  const { weeklyPlan } = useUser();

  if (!weeklyPlan) return null;

  const todayIndex = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
  const todayPlan = weeklyPlan.days[todayIndex];

  const weekTotals = weeklyPlan.days
    .filter(d => !d.skipped)
    .reduce(
      (acc, d) => ({
        protein: acc.protein + d.totalProtein,
        carbs: acc.carbs + d.totalCarbs,
        fat: acc.fat + d.totalFat,
      }),
      { protein: 0, carbs: 0, fat: 0 }
    );

  const activeDays = weeklyPlan.days.filter(d => !d.skipped).length || 1;

  const dailyData = todayPlan && !todayPlan.skipped
    ? [
        { name: "Protein", value: todayPlan.totalProtein, color: "hsl(152, 55%, 42%)" },
        { name: "Carbs", value: todayPlan.totalCarbs, color: "hsl(38, 92%, 50%)" },
        { name: "Fat", value: todayPlan.totalFat, color: "hsl(200, 75%, 50%)" },
      ]
    : [];

  const weeklyAvgData = [
    { name: "Protein", value: Math.round(weekTotals.protein / activeDays), color: "hsl(152, 55%, 42%)" },
    { name: "Carbs", value: Math.round(weekTotals.carbs / activeDays), color: "hsl(38, 92%, 50%)" },
    { name: "Fat", value: Math.round(weekTotals.fat / activeDays), color: "hsl(200, 75%, 50%)" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl p-5 shadow-card border border-border/50"
    >
      <h2 className="font-display font-bold text-card-foreground mb-4">
        📊 Macro Breakdown
      </h2>

      <div className="grid grid-cols-2 gap-4">
        {/* Daily chart */}
        <div>
          <h3 className="text-xs font-bold text-muted-foreground text-center mb-2">Today</h3>
          {dailyData.length > 0 ? (
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={dailyData}
                    cx="50%"
                    cy="50%"
                    innerRadius={25}
                    outerRadius={50}
                    dataKey="value"
                    strokeWidth={2}
                    stroke="hsl(var(--card))"
                  >
                    {dailyData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number, name: string) => [`${value}g`, name]}
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-32 flex items-center justify-center text-xs text-muted-foreground">
              Day skipped
            </div>
          )}
        </div>

        {/* Weekly avg chart */}
        <div>
          <h3 className="text-xs font-bold text-muted-foreground text-center mb-2">Weekly Avg</h3>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={weeklyAvgData}
                  cx="50%"
                  cy="50%"
                  innerRadius={25}
                  outerRadius={50}
                  dataKey="value"
                  strokeWidth={2}
                  stroke="hsl(var(--card))"
                >
                  {weeklyAvgData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number, name: string) => [`${value}g`, name]}
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-3">
        {[
          { label: "Protein", color: "bg-primary" },
          { label: "Carbs", color: "bg-warning" },
          { label: "Fat", color: "bg-info" },
        ].map(item => (
          <span key={item.label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <div className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
            {item.label}
          </span>
        ))}
      </div>

      {/* Numbers */}
      <div className="grid grid-cols-3 gap-2 mt-4">
        {(dailyData.length > 0 ? dailyData : weeklyAvgData).map(item => (
          <div key={item.name} className="text-center bg-muted/30 rounded-xl p-2.5">
            <p className="font-display font-bold text-card-foreground text-lg">{item.value}g</p>
            <p className="text-[10px] text-muted-foreground">{item.name}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

import { Meal } from "./types";

export const healthyCheatSnacks: Meal[] = [
  {
    id: "cheat1", name: "Dark Chocolate & Almonds", type: "snack", emoji: "🍫",
    calories: 280, protein: 6, carbs: 24, fat: 18, portionSize: "50g chocolate + 20g almonds",
    ingredients: [
      { name: "Dark chocolate (70%+)", quantity: "50g", category: "Treats" },
      { name: "Almonds", quantity: "20g", category: "Nuts" },
    ],
    cookingSteps: ["Break chocolate into squares.", "Pair with almonds.", "Enjoy mindfully!"],
    cookingTime: 1, reason: "Dark chocolate is rich in antioxidants — a smart treat!", preference: "veg",
  },
  {
    id: "cheat2", name: "Frozen Yogurt Bowl", type: "snack", emoji: "🍦",
    calories: 250, protein: 8, carbs: 40, fat: 6, portionSize: "1 bowl",
    ingredients: [
      { name: "Frozen yogurt", quantity: "150g", category: "Dairy" },
      { name: "Fresh berries", quantity: "50g", category: "Fruits" },
      { name: "Granola", quantity: "20g", category: "Grains" },
    ],
    cookingSteps: ["Scoop frozen yogurt into a bowl.", "Top with berries and granola.", "Eat immediately!"],
    cookingTime: 2, reason: "Satisfies ice cream cravings with probiotics and less sugar.", preference: "veg",
  },
  {
    id: "cheat3", name: "Banana Pancakes", type: "snack", emoji: "🥞",
    calories: 320, protein: 12, carbs: 45, fat: 10, portionSize: "3 small pancakes",
    ingredients: [
      { name: "Banana", quantity: "1 large", category: "Fruits" },
      { name: "Oat flour", quantity: "40g", category: "Grains" },
      { name: "Egg", quantity: "1", category: "Protein" },
      { name: "Honey", quantity: "1 tbsp", category: "Sweeteners" },
    ],
    cookingSteps: ["Mash banana, mix with oat flour and egg.", "Cook small pancakes on low heat.", "Drizzle honey on top."],
    cookingTime: 10, reason: "Naturally sweet pancakes without refined sugar!", preference: "egg",
  },
  {
    id: "cheat4", name: "Homemade Energy Bites", type: "snack", emoji: "🟤",
    calories: 200, protein: 8, carbs: 26, fat: 9, portionSize: "4 bites",
    ingredients: [
      { name: "Oats", quantity: "40g", category: "Grains" },
      { name: "Peanut butter", quantity: "2 tbsp", category: "Nuts" },
      { name: "Honey", quantity: "1 tbsp", category: "Sweeteners" },
      { name: "Dark chocolate chips", quantity: "10g", category: "Treats" },
    ],
    cookingSteps: ["Mix all ingredients in a bowl.", "Roll into small balls.", "Refrigerate for 30 mins."],
    cookingTime: 5, reason: "Satisfying sweet treat packed with fiber and healthy fats.", preference: "veg",
  },
  {
    id: "cheat5", name: "Cheese & Crackers", type: "snack", emoji: "🧀",
    calories: 300, protein: 12, carbs: 28, fat: 16, portionSize: "6 crackers + cheese",
    ingredients: [
      { name: "Whole grain crackers", quantity: "6", category: "Grains" },
      { name: "Cheddar cheese", quantity: "40g", category: "Dairy" },
      { name: "Grapes", quantity: "50g", category: "Fruits" },
    ],
    cookingSteps: ["Arrange crackers on a plate.", "Slice cheese and place on crackers.", "Serve with grapes."],
    cookingTime: 2, reason: "A classic combo that's satisfying without going overboard.", preference: "veg",
  },
];

export function pickRandomCheatSnack(): Meal {
  const idx = Math.floor(Math.random() * healthyCheatSnacks.length);
  return {
    ...healthyCheatSnacks[idx],
    id: `cheat-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  };
}

import { Meal, MealPreference, MealType, DayPlan, WeeklyPlan, UserProfile, Ingredient, Allergy } from "./types";
import { getWorkoutForDay } from "./workoutData";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// ---------- Meal Database ----------

const breakfastMeals: Meal[] = [
  {
    id: "b1", name: "Oatmeal with Berries & Almonds", type: "breakfast", emoji: "🥣",
    calories: 350, protein: 12, carbs: 52, fat: 10, portionSize: "1 bowl (300g)",
    ingredients: [
      { name: "Rolled oats", quantity: "80g", category: "Grains" },
      { name: "Mixed berries", quantity: "100g", category: "Fruits" },
      { name: "Almonds", quantity: "15g", category: "Nuts" },
      { name: "Honey", quantity: "1 tsp", category: "Sweeteners" },
      { name: "Milk", quantity: "200ml", category: "Dairy" },
    ],
    cookingSteps: ["Boil milk in a pan.", "Add oats and cook for 5 mins, stirring.", "Top with berries, almonds, and honey."],
    cookingTime: 10, reason: "Oats provide sustained energy and fiber to kickstart your day.", preference: "veg",
  },
  {
    id: "b2", name: "Scrambled Eggs on Toast", type: "breakfast", emoji: "🍳",
    calories: 380, protein: 22, carbs: 30, fat: 18, portionSize: "2 eggs + 2 slices toast",
    ingredients: [
      { name: "Eggs", quantity: "2", category: "Protein" },
      { name: "Whole wheat bread", quantity: "2 slices", category: "Grains" },
      { name: "Butter", quantity: "10g", category: "Dairy" },
      { name: "Salt & pepper", quantity: "to taste", category: "Seasoning" },
    ],
    cookingSteps: ["Whisk eggs with salt & pepper.", "Melt butter in a pan, pour eggs.", "Scramble on low heat. Toast bread. Serve together."],
    cookingTime: 8, reason: "High protein start helps maintain muscle and keeps you full.", preference: "egg",
  },
  {
    id: "b3", name: "Greek Yogurt Parfait", type: "breakfast", emoji: "🥛",
    calories: 300, protein: 18, carbs: 38, fat: 8, portionSize: "1 bowl (280g)",
    ingredients: [
      { name: "Greek yogurt", quantity: "200g", category: "Dairy" },
      { name: "Granola", quantity: "40g", category: "Grains" },
      { name: "Banana", quantity: "1 small", category: "Fruits" },
      { name: "Honey", quantity: "1 tsp", category: "Sweeteners" },
    ],
    cookingSteps: ["Layer yogurt in a bowl.", "Add granola and sliced banana.", "Drizzle honey on top."],
    cookingTime: 5, reason: "Probiotics from yogurt aid digestion, while granola adds crunch and energy.", preference: "veg",
  },
  {
    id: "b4", name: "Avocado Toast with Egg", type: "breakfast", emoji: "🥑",
    calories: 420, protein: 16, carbs: 35, fat: 24, portionSize: "2 slices",
    ingredients: [
      { name: "Whole wheat bread", quantity: "2 slices", category: "Grains" },
      { name: "Avocado", quantity: "1/2", category: "Fruits" },
      { name: "Egg", quantity: "1", category: "Protein" },
      { name: "Chili flakes", quantity: "pinch", category: "Seasoning" },
      { name: "Lemon juice", quantity: "1 tsp", category: "Condiments" },
    ],
    cookingSteps: ["Toast bread. Mash avocado with lemon juice.", "Spread avocado on toast.", "Fry egg and place on top. Add chili flakes."],
    cookingTime: 10, reason: "Healthy fats from avocado support brain function and satiety.", preference: "egg",
  },
  {
    id: "b5", name: "Smoothie Bowl", type: "breakfast", emoji: "🫐",
    calories: 320, protein: 10, carbs: 55, fat: 6, portionSize: "1 bowl (350g)",
    ingredients: [
      { name: "Frozen berries", quantity: "150g", category: "Fruits" },
      { name: "Banana", quantity: "1", category: "Fruits" },
      { name: "Almond milk", quantity: "100ml", category: "Dairy" },
      { name: "Chia seeds", quantity: "1 tbsp", category: "Seeds" },
      { name: "Granola", quantity: "30g", category: "Grains" },
    ],
    cookingSteps: ["Blend berries, banana, and almond milk until thick.", "Pour into bowl.", "Top with chia seeds and granola."],
    cookingTime: 5, reason: "Packed with antioxidants and vitamins to boost your immune system.", preference: "veg",
  },
  {
    id: "b6", name: "Paneer Paratha", type: "breakfast", emoji: "🫓",
    calories: 400, protein: 16, carbs: 42, fat: 18, portionSize: "2 parathas",
    ingredients: [
      { name: "Whole wheat flour", quantity: "100g", category: "Grains" },
      { name: "Paneer", quantity: "80g", category: "Dairy" },
      { name: "Green chili", quantity: "1", category: "Vegetables" },
      { name: "Ghee", quantity: "1 tbsp", category: "Dairy" },
      { name: "Curd", quantity: "50g", category: "Dairy" },
    ],
    cookingSteps: ["Knead dough with flour and water.", "Mix crumbled paneer with chili for stuffing.", "Roll parathas, cook with ghee. Serve with curd."],
    cookingTime: 20, reason: "Paneer provides calcium and protein for strong bones.", preference: "veg",
  },
];

const lunchMeals: Meal[] = [
  {
    id: "l1", name: "Grilled Chicken Salad", type: "lunch", emoji: "🥗",
    calories: 450, protein: 38, carbs: 20, fat: 22, portionSize: "1 large bowl",
    ingredients: [
      { name: "Chicken breast", quantity: "150g", category: "Protein" },
      { name: "Mixed greens", quantity: "100g", category: "Vegetables" },
      { name: "Cherry tomatoes", quantity: "50g", category: "Vegetables" },
      { name: "Olive oil", quantity: "1 tbsp", category: "Oils" },
      { name: "Feta cheese", quantity: "30g", category: "Dairy" },
    ],
    cookingSteps: ["Season and grill chicken for 6 mins each side.", "Toss greens, tomatoes, and feta.", "Slice chicken and place on salad. Drizzle olive oil."],
    cookingTime: 20, reason: "Lean protein with fresh veggies supports muscle recovery.", preference: "non_veg",
  },
  {
    id: "l2", name: "Dal Tadka with Brown Rice", type: "lunch", emoji: "🍛",
    calories: 480, protein: 18, carbs: 72, fat: 12, portionSize: "1 plate",
    ingredients: [
      { name: "Yellow lentils", quantity: "100g", category: "Legumes" },
      { name: "Brown rice", quantity: "80g", category: "Grains" },
      { name: "Onion", quantity: "1", category: "Vegetables" },
      { name: "Tomato", quantity: "1", category: "Vegetables" },
      { name: "Ghee", quantity: "1 tsp", category: "Dairy" },
      { name: "Cumin & turmeric", quantity: "1 tsp each", category: "Spices" },
    ],
    cookingSteps: ["Cook lentils with turmeric until soft.", "Prepare tadka with ghee, cumin, onion, tomato.", "Pour tadka over dal. Serve with brown rice."],
    cookingTime: 30, reason: "Lentils are a plant-based protein powerhouse with essential minerals.", preference: "veg",
  },
  {
    id: "l3", name: "Quinoa & Veggie Bowl", type: "lunch", emoji: "🥙",
    calories: 420, protein: 15, carbs: 58, fat: 14, portionSize: "1 bowl (350g)",
    ingredients: [
      { name: "Quinoa", quantity: "80g", category: "Grains" },
      { name: "Bell peppers", quantity: "1", category: "Vegetables" },
      { name: "Chickpeas", quantity: "80g", category: "Legumes" },
      { name: "Cucumber", quantity: "1/2", category: "Vegetables" },
      { name: "Tahini", quantity: "1 tbsp", category: "Condiments" },
      { name: "Lemon juice", quantity: "1 tbsp", category: "Condiments" },
    ],
    cookingSteps: ["Cook quinoa as per packet instructions.", "Chop veggies and mix with chickpeas.", "Toss with quinoa, tahini, and lemon juice."],
    cookingTime: 20, reason: "Quinoa is a complete protein, perfect for sustained energy.", preference: "veg",
  },
  {
    id: "l4", name: "Egg Fried Rice", type: "lunch", emoji: "🍚",
    calories: 440, protein: 18, carbs: 55, fat: 16, portionSize: "1 plate",
    ingredients: [
      { name: "Cooked rice", quantity: "200g", category: "Grains" },
      { name: "Eggs", quantity: "2", category: "Protein" },
      { name: "Mixed vegetables", quantity: "100g", category: "Vegetables" },
      { name: "Soy sauce", quantity: "1 tbsp", category: "Condiments" },
      { name: "Sesame oil", quantity: "1 tsp", category: "Oils" },
    ],
    cookingSteps: ["Heat oil, scramble eggs, set aside.", "Stir-fry veggies, add rice and soy sauce.", "Mix in eggs. Drizzle sesame oil."],
    cookingTime: 15, reason: "Quick, balanced meal with protein from eggs and energy from rice.", preference: "egg",
  },
  {
    id: "l5", name: "Grilled Fish Tacos", type: "lunch", emoji: "🌮",
    calories: 460, protein: 32, carbs: 40, fat: 18, portionSize: "3 tacos",
    ingredients: [
      { name: "White fish fillet", quantity: "150g", category: "Protein" },
      { name: "Tortillas", quantity: "3 small", category: "Grains" },
      { name: "Cabbage slaw", quantity: "60g", category: "Vegetables" },
      { name: "Lime", quantity: "1", category: "Fruits" },
      { name: "Greek yogurt", quantity: "2 tbsp", category: "Dairy" },
    ],
    cookingSteps: ["Season fish and grill 4 mins each side.", "Warm tortillas. Shred fish.", "Assemble with slaw, yogurt sauce, and lime."],
    cookingTime: 15, reason: "Fish provides omega-3 fatty acids for heart health.", preference: "non_veg",
  },
];

const dinnerMeals: Meal[] = [
  {
    id: "d1", name: "Baked Salmon with Veggies", type: "dinner", emoji: "🐟",
    calories: 480, protein: 35, carbs: 25, fat: 26, portionSize: "1 fillet + veggies",
    ingredients: [
      { name: "Salmon fillet", quantity: "150g", category: "Protein" },
      { name: "Broccoli", quantity: "100g", category: "Vegetables" },
      { name: "Sweet potato", quantity: "100g", category: "Vegetables" },
      { name: "Olive oil", quantity: "1 tbsp", category: "Oils" },
      { name: "Lemon", quantity: "1/2", category: "Fruits" },
    ],
    cookingSteps: ["Preheat oven to 200°C.", "Place salmon and veggies on tray, drizzle oil.", "Bake for 20 mins. Squeeze lemon before serving."],
    cookingTime: 25, reason: "Omega-3 rich salmon supports recovery and reduces inflammation.", preference: "non_veg",
  },
  {
    id: "d2", name: "Palak Paneer with Roti", type: "dinner", emoji: "🧀",
    calories: 440, protein: 20, carbs: 42, fat: 22, portionSize: "1 bowl + 2 rotis",
    ingredients: [
      { name: "Spinach", quantity: "200g", category: "Vegetables" },
      { name: "Paneer", quantity: "100g", category: "Dairy" },
      { name: "Onion", quantity: "1", category: "Vegetables" },
      { name: "Whole wheat flour", quantity: "80g", category: "Grains" },
      { name: "Cream", quantity: "1 tbsp", category: "Dairy" },
    ],
    cookingSteps: ["Blanch and puree spinach.", "Sauté onion, add spices, then spinach puree.", "Add paneer cubes and cream. Serve with fresh roti."],
    cookingTime: 30, reason: "Spinach is loaded with iron, and paneer adds muscle-building protein.", preference: "veg",
  },
  {
    id: "d3", name: "Chicken Stir-Fry with Noodles", type: "dinner", emoji: "🍜",
    calories: 500, protein: 32, carbs: 50, fat: 18, portionSize: "1 plate",
    ingredients: [
      { name: "Chicken breast", quantity: "150g", category: "Protein" },
      { name: "Egg noodles", quantity: "100g", category: "Grains" },
      { name: "Bell peppers", quantity: "1", category: "Vegetables" },
      { name: "Soy sauce", quantity: "2 tbsp", category: "Condiments" },
      { name: "Garlic & ginger", quantity: "1 tsp each", category: "Seasoning" },
    ],
    cookingSteps: ["Cook noodles, drain. Slice chicken.", "Stir-fry chicken with garlic & ginger.", "Add peppers, noodles, and soy sauce. Toss well."],
    cookingTime: 20, reason: "Balanced protein and carbs for evening muscle repair.", preference: "non_veg",
  },
  {
    id: "d4", name: "Veggie Bean Chili", type: "dinner", emoji: "🫘",
    calories: 380, protein: 16, carbs: 52, fat: 10, portionSize: "1 large bowl",
    ingredients: [
      { name: "Kidney beans", quantity: "100g", category: "Legumes" },
      { name: "Tomatoes", quantity: "200g", category: "Vegetables" },
      { name: "Onion", quantity: "1", category: "Vegetables" },
      { name: "Corn", quantity: "50g", category: "Vegetables" },
      { name: "Chili powder", quantity: "1 tsp", category: "Spices" },
    ],
    cookingSteps: ["Sauté onion. Add tomatoes and spices.", "Add beans and corn. Simmer 20 mins.", "Serve hot with a squeeze of lime."],
    cookingTime: 30, reason: "Beans are fiber-rich, keeping you full overnight and aiding digestion.", preference: "veg",
  },
  {
    id: "d5", name: "Egg Curry with Chapati", type: "dinner", emoji: "🥚",
    calories: 430, protein: 20, carbs: 40, fat: 20, portionSize: "2 eggs + 2 chapatis",
    ingredients: [
      { name: "Eggs", quantity: "2", category: "Protein" },
      { name: "Onion", quantity: "1", category: "Vegetables" },
      { name: "Tomato", quantity: "2", category: "Vegetables" },
      { name: "Whole wheat flour", quantity: "80g", category: "Grains" },
      { name: "Spices (cumin, coriander, turmeric)", quantity: "as needed", category: "Spices" },
    ],
    cookingSteps: ["Boil and halve eggs.", "Make gravy with onion, tomato, and spices.", "Add eggs to gravy. Serve with fresh chapati."],
    cookingTime: 25, reason: "Eggs provide complete protein with all essential amino acids.", preference: "egg",
  },
];

const snackMeals: Meal[] = [
  {
    id: "s1", name: "Mixed Nuts & Trail Mix", type: "snack", emoji: "🥜",
    calories: 200, protein: 6, carbs: 15, fat: 14, portionSize: "40g handful",
    ingredients: [
      { name: "Almonds", quantity: "10", category: "Nuts" },
      { name: "Walnuts", quantity: "5", category: "Nuts" },
      { name: "Raisins", quantity: "10g", category: "Dried Fruits" },
    ],
    cookingSteps: ["Mix all nuts together.", "Store in an airtight container.", "Grab a handful when hungry!"],
    cookingTime: 2, reason: "Healthy fats and natural sugars provide a quick energy boost.", preference: "veg",
  },
  {
    id: "s2", name: "Apple Slices with Peanut Butter", type: "snack", emoji: "🍎",
    calories: 220, protein: 6, carbs: 28, fat: 10, portionSize: "1 apple + 1 tbsp PB",
    ingredients: [
      { name: "Apple", quantity: "1 medium", category: "Fruits" },
      { name: "Peanut butter", quantity: "1 tbsp", category: "Nuts" },
    ],
    cookingSteps: ["Slice apple into wedges.", "Serve with peanut butter for dipping."],
    cookingTime: 2, reason: "Fiber from apple + protein from PB keeps you satisfied between meals.", preference: "veg",
  },
  {
    id: "s3", name: "Boiled Egg & Veggies", type: "snack", emoji: "🥚",
    calories: 150, protein: 12, carbs: 8, fat: 8, portionSize: "1 egg + veggie sticks",
    ingredients: [
      { name: "Egg", quantity: "1", category: "Protein" },
      { name: "Carrot sticks", quantity: "50g", category: "Vegetables" },
      { name: "Cucumber", quantity: "50g", category: "Vegetables" },
    ],
    cookingSteps: ["Boil egg for 8 mins.", "Slice carrots and cucumber.", "Enjoy together with a pinch of salt."],
    cookingTime: 10, reason: "High protein, low calorie snack ideal for weight management.", preference: "egg",
  },
  {
    id: "s4", name: "Protein Smoothie", type: "snack", emoji: "🥤",
    calories: 250, protein: 20, carbs: 30, fat: 5, portionSize: "1 glass (300ml)",
    ingredients: [
      { name: "Banana", quantity: "1", category: "Fruits" },
      { name: "Milk", quantity: "200ml", category: "Dairy" },
      { name: "Protein powder", quantity: "1 scoop", category: "Supplements" },
    ],
    cookingSteps: ["Add all ingredients to a blender.", "Blend until smooth.", "Pour and enjoy immediately."],
    cookingTime: 3, reason: "Quick protein boost perfect for post-workout recovery.", preference: "veg",
  },
  {
    id: "s5", name: "Hummus with Veggies", type: "snack", emoji: "🫕",
    calories: 180, protein: 8, carbs: 22, fat: 8, portionSize: "3 tbsp + veggie sticks",
    ingredients: [
      { name: "Hummus", quantity: "60g", category: "Legumes" },
      { name: "Carrots", quantity: "50g", category: "Vegetables" },
      { name: "Bell pepper strips", quantity: "50g", category: "Vegetables" },
      { name: "Cucumber", quantity: "50g", category: "Vegetables" },
    ],
    cookingSteps: ["Slice vegetables into sticks.", "Scoop hummus into a small bowl.", "Dip and enjoy!"],
    cookingTime: 5, reason: "Chickpeas provide protein and fiber for lasting energy.", preference: "veg",
  },
];

const allMeals: Record<MealType, Meal[]> = {
  breakfast: breakfastMeals,
  lunch: lunchMeals,
  dinner: dinnerMeals,
  snack: snackMeals,
};

// ---------- Helpers ----------

function filterByPreference(meals: Meal[], pref: MealPreference): Meal[] {
  if (pref === "non_veg") return meals;
  if (pref === "egg") return meals.filter(m => m.preference === "veg" || m.preference === "egg");
  return meals.filter(m => m.preference === "veg");
}

function filterByAllergies(meals: Meal[], allergies: Allergy[]): Meal[] {
  if (!allergies || allergies.length === 0) return meals;
  return meals.filter(meal => {
    const allergens = meal.allergens || detectAllergens(meal);
    return !allergens.some(a => allergies.includes(a));
  });
}

function detectAllergens(meal: Meal): Allergy[] {
  const allergens: Allergy[] = [];
  const ingNames = meal.ingredients.map(i => i.name.toLowerCase()).join(" ");
  const mealName = meal.name.toLowerCase();
  const combined = ingNames + " " + mealName;

  if (/milk|cream|yogurt|cheese|butter|paneer|curd|ghee|dairy/.test(combined)) allergens.push("lactose");
  if (/bread|wheat|flour|noodle|pasta|tortilla|chapati|roti|paratha|granola|cracker/.test(combined)) allergens.push("gluten");
  if (/almond|walnut|cashew|peanut|nut|pistachio/.test(combined)) allergens.push("nut");
  if (/fish|salmon|shrimp|prawn|seafood|tuna|crab/.test(combined)) allergens.push("seafood");
  if (/\begg\b/.test(combined)) allergens.push("egg");

  return allergens;
}

function filterByDietMode(meals: Meal[], dietMode: string): Meal[] {
  if (dietMode === "high_protein") {
    return meals.sort((a, b) => b.protein - a.protein);
  }
  if (dietMode === "keto") {
    return meals.filter(m => m.carbs < 30).length > 0
      ? meals.filter(m => m.carbs < 30)
      : meals.sort((a, b) => a.carbs - b.carbs).slice(0, Math.max(2, Math.ceil(meals.length / 2)));
  }
  return meals;
}

function applyAllFilters(meals: Meal[], profile: UserProfile): Meal[] {
  let filtered = filterByPreference(meals, profile.mealPreference);
  filtered = filterByAllergies(filtered, profile.allergies || []);
  filtered = filterByDietMode(filtered, profile.dietMode || "balanced");
  return filtered.length > 0 ? filtered : filterByPreference(meals, profile.mealPreference);
}

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function calcTargetCalories(profile: UserProfile): number {
  // Mifflin-St Jeor
  let bmr: number;
  if (profile.gender === "male") {
    bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age + 5;
  } else {
    bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age - 161;
  }

  const multipliers: Record<string, number> = {
    sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9,
  };
  let tdee = bmr * (multipliers[profile.activityLevel] || 1.55);

  switch (profile.fitnessGoal) {
    case "weight_loss": tdee -= 500; break;
    case "weight_gain": tdee += 400; break;
    case "muscle_building": tdee += 300; break;
  }

  return Math.round(tdee);
}

// ---------- Generators ----------

function generateDayPlan(day: string, profile: UserProfile, usedIds: Set<string>, dayIndex: number): DayPlan {
  const pick = (type: MealType): Meal => {
    const filtered = applyAllFilters(allMeals[type], profile);
    const available = filtered.filter(m => !usedIds.has(m.id));
    const pool = available.length > 0 ? available : filtered;
    const meal = pickRandom(pool);
    const uniqueMeal = { ...meal, id: `${meal.id}-${day}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` };
    usedIds.add(meal.id);
    return uniqueMeal;
  };

  const meals = [pick("breakfast"), pick("lunch"), pick("dinner"), pick("snack")];
  const workout = getWorkoutForDay(profile.fitnessGoal, dayIndex);

  return {
    day,
    date: new Date().toISOString().split("T")[0],
    meals,
    totalCalories: meals.reduce((s, m) => s + m.calories, 0),
    totalProtein: meals.reduce((s, m) => s + m.protein, 0),
    totalCarbs: meals.reduce((s, m) => s + m.carbs, 0),
    totalFat: meals.reduce((s, m) => s + m.fat, 0),
    skipped: false,
    workout,
  };
}

export function generateWeeklyPlan(profile: UserProfile): WeeklyPlan {
  const usedIds = new Set<string>();
  const days = DAYS.map((d, i) => generateDayPlan(d, profile, usedIds, i));
  return {
    days,
    targetCalories: calcTargetCalories(profile),
    generatedAt: new Date().toISOString(),
  };
}

export function swapMeal(plan: WeeklyPlan, dayIndex: number, mealIndex: number, profile: UserProfile): WeeklyPlan {
  const meal = plan.days[dayIndex].meals[mealIndex];
  const type = meal.type;
  const filtered = applyAllFilters(allMeals[type], profile);
  const available = filtered.filter(m => m.id !== meal.id.split("-")[0]);
  if (available.length === 0) return plan;
  const newMeal = { ...pickRandom(available), id: `swap-${Date.now()}-${Math.random().toString(36).slice(2, 6)}` };

  const newDays = [...plan.days];
  const newMeals = [...newDays[dayIndex].meals];
  newMeals[mealIndex] = newMeal;
  newDays[dayIndex] = {
    ...newDays[dayIndex],
    meals: newMeals,
    totalCalories: newMeals.reduce((s, m) => s + m.calories, 0),
    totalProtein: newMeals.reduce((s, m) => s + m.protein, 0),
    totalCarbs: newMeals.reduce((s, m) => s + m.carbs, 0),
    totalFat: newMeals.reduce((s, m) => s + m.fat, 0),
  };

  return { ...plan, days: newDays };
}

export function getGroceryList(plan: WeeklyPlan): Record<string, Ingredient[]> {
  const grouped: Record<string, Map<string, Ingredient>> = {};

  plan.days.forEach(day => {
    if (day.skipped) return;
    day.meals.forEach(meal => {
      meal.ingredients.forEach(ing => {
        if (!grouped[ing.category]) grouped[ing.category] = new Map();
        if (!grouped[ing.category].has(ing.name)) {
          grouped[ing.category].set(ing.name, { ...ing });
        }
      });
    });
  });

  const result: Record<string, Ingredient[]> = {};
  Object.entries(grouped).forEach(([cat, map]) => {
    result[cat] = Array.from(map.values());
  });
  return result;
}

export { calcTargetCalories, DAYS };

export type Gender = "male" | "female" | "other";
export type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "very_active";
export type FitnessGoal = "weight_loss" | "weight_gain" | "muscle_building" | "maintenance";
export type MealPreference = "veg" | "non_veg" | "egg";
export type MealType = "breakfast" | "lunch" | "dinner" | "snack";

export interface UserProfile {
  age: number;
  height: number; // cm
  weight: number; // kg
  gender: Gender;
  activityLevel: ActivityLevel;
  fitnessGoal: FitnessGoal;
  mealPreference: MealPreference;
}

export interface Meal {
  id: string;
  name: string;
  type: MealType;
  emoji: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  portionSize: string;
  ingredients: Ingredient[];
  cookingSteps: string[];
  cookingTime: number; // minutes
  reason: string;
  preference: MealPreference;
}

export interface Ingredient {
  name: string;
  quantity: string;
  category: string;
}

export interface DayPlan {
  day: string;
  date: string;
  meals: Meal[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  skipped: boolean;
}

export interface WeeklyPlan {
  days: DayPlan[];
  targetCalories: number;
  generatedAt: string;
}

export interface WeightEntry {
  date: string;
  weight: number;
}

export interface DailyIntake {
  date: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  waterGlasses: number;
}

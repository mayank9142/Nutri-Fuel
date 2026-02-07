export type Gender = "male" | "female" | "other";
export type ActivityLevel = "sedentary" | "light" | "moderate" | "active" | "very_active";
export type FitnessGoal = "weight_loss" | "weight_gain" | "muscle_building" | "maintenance";
export type MealPreference = "veg" | "non_veg" | "egg";
export type MealType = "breakfast" | "lunch" | "dinner" | "snack";
export type DietMode = "balanced" | "high_protein" | "keto";
export type Allergy = "lactose" | "gluten" | "nut" | "seafood" | "egg" | "other";

export interface UserProfile {
  age: number;
  height: number; // cm
  weight: number; // kg
  gender: Gender;
  activityLevel: ActivityLevel;
  fitnessGoal: FitnessGoal;
  mealPreference: MealPreference;
  allergies: Allergy[];
  customAllergy?: string;
  dietMode: DietMode;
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
  allergens?: Allergy[];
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
  workout?: WorkoutSuggestion;
  cheatSnack?: boolean;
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

export interface WorkoutSuggestion {
  name: string;
  duration: string;
  emoji: string;
  description: string;
  intensity: "low" | "moderate" | "high";
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  completedDates: string[];
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  emoji: string;
  description: string;
  unlockedAt?: string;
}

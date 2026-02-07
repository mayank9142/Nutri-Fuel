import { FitnessGoal, WorkoutSuggestion } from "./types";

const fatLossWorkouts: WorkoutSuggestion[] = [
  { name: "Brisk Walk", duration: "30 min", emoji: "🚶", description: "Walk at a fast pace to burn calories and improve stamina.", intensity: "low" },
  { name: "HIIT Cardio", duration: "20 min", emoji: "🔥", description: "High-intensity intervals: 30s sprint, 30s rest. Great for fat burn.", intensity: "high" },
  { name: "Jump Rope", duration: "15 min", emoji: "⏩", description: "Skipping rope session to boost cardio and coordination.", intensity: "high" },
  { name: "Cycling", duration: "30 min", emoji: "🚴", description: "Moderate-pace cycling for endurance and calorie burn.", intensity: "moderate" },
  { name: "Dance Workout", duration: "25 min", emoji: "💃", description: "Fun dance cardio to burn calories while having a blast.", intensity: "moderate" },
  { name: "Swimming", duration: "30 min", emoji: "🏊", description: "Full-body workout that's easy on joints.", intensity: "moderate" },
  { name: "Stair Climbing", duration: "20 min", emoji: "🪜", description: "Climb stairs to tone legs and boost heart rate.", intensity: "high" },
];

const muscleGainWorkouts: WorkoutSuggestion[] = [
  { name: "Upper Body Strength", duration: "40 min", emoji: "💪", description: "Push-ups, dumbbell press, rows, and shoulder press.", intensity: "high" },
  { name: "Lower Body Strength", duration: "40 min", emoji: "🦵", description: "Squats, lunges, deadlifts, and calf raises.", intensity: "high" },
  { name: "Core & Abs", duration: "20 min", emoji: "🧱", description: "Planks, crunches, leg raises, and Russian twists.", intensity: "moderate" },
  { name: "Full Body Circuit", duration: "35 min", emoji: "⚡", description: "Compound movements targeting all major muscle groups.", intensity: "high" },
  { name: "Pull Day", duration: "40 min", emoji: "🏋️", description: "Back rows, bicep curls, face pulls, and pull-ups.", intensity: "high" },
  { name: "Push Day", duration: "40 min", emoji: "🔱", description: "Bench press, shoulder press, tricep dips, and flyes.", intensity: "high" },
  { name: "Active Recovery", duration: "25 min", emoji: "🧘", description: "Light stretching, foam rolling, and yoga poses.", intensity: "low" },
];

const maintenanceWorkouts: WorkoutSuggestion[] = [
  { name: "Yoga & Stretching", duration: "30 min", emoji: "🧘", description: "Gentle yoga flow for flexibility and mindfulness.", intensity: "low" },
  { name: "Light Jog", duration: "25 min", emoji: "🏃", description: "Easy-paced jogging to maintain cardiovascular fitness.", intensity: "low" },
  { name: "Mixed Cardio", duration: "30 min", emoji: "🎯", description: "Combination of walking, light jog, and bodyweight exercises.", intensity: "moderate" },
  { name: "Pilates", duration: "30 min", emoji: "🤸", description: "Core-focused exercises for posture and strength.", intensity: "moderate" },
  { name: "Bodyweight Circuit", duration: "25 min", emoji: "🔄", description: "Push-ups, squats, lunges — no equipment needed.", intensity: "moderate" },
  { name: "Stretching Session", duration: "20 min", emoji: "🙆", description: "Full-body stretches to improve mobility.", intensity: "low" },
  { name: "Nature Walk", duration: "40 min", emoji: "🌿", description: "Relaxing walk outdoors for mental and physical well-being.", intensity: "low" },
];

const weightGainWorkouts: WorkoutSuggestion[] = [
  { name: "Heavy Compound Lifts", duration: "45 min", emoji: "🏋️", description: "Squats, deadlifts, bench press — heavy weights, low reps.", intensity: "high" },
  { name: "Upper Body Hypertrophy", duration: "40 min", emoji: "💪", description: "Moderate weight, high reps for muscle growth.", intensity: "moderate" },
  { name: "Lower Body Hypertrophy", duration: "40 min", emoji: "🦵", description: "Leg press, hamstring curls, and calf raises.", intensity: "moderate" },
  { name: "Rest Day Stretch", duration: "20 min", emoji: "😴", description: "Light stretching and foam rolling for recovery.", intensity: "low" },
  { name: "Push Pull Legs", duration: "45 min", emoji: "⚡", description: "Classic PPL split focusing on progressive overload.", intensity: "high" },
  { name: "Arms & Shoulders", duration: "35 min", emoji: "🔱", description: "Isolation exercises for biceps, triceps, and delts.", intensity: "moderate" },
  { name: "Active Recovery", duration: "25 min", emoji: "🧘", description: "Yoga, light walking, and mobility work.", intensity: "low" },
];

const workoutsByGoal: Record<FitnessGoal, WorkoutSuggestion[]> = {
  weight_loss: fatLossWorkouts,
  muscle_building: muscleGainWorkouts,
  maintenance: maintenanceWorkouts,
  weight_gain: weightGainWorkouts,
};

export function getWorkoutForDay(goal: FitnessGoal, dayIndex: number): WorkoutSuggestion {
  const workouts = workoutsByGoal[goal];
  return workouts[dayIndex % workouts.length];
}

export function getAllWorkoutsForGoal(goal: FitnessGoal): WorkoutSuggestion[] {
  return workoutsByGoal[goal];
}

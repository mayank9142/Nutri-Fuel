import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { UserProfile, WeeklyPlan, WeightEntry, DailyIntake } from "@/lib/types";
import { generateWeeklyPlan } from "@/lib/mealData";

interface UserContextType {
  profile: UserProfile | null;
  setProfile: (p: UserProfile) => void;
  weeklyPlan: WeeklyPlan | null;
  setWeeklyPlan: (p: WeeklyPlan) => void;
  regeneratePlan: () => void;
  weightHistory: WeightEntry[];
  addWeightEntry: (entry: WeightEntry) => void;
  dailyIntakes: DailyIntake[];
  addDailyIntake: (intake: DailyIntake) => void;
  waterGlasses: number;
  setWaterGlasses: (n: number) => void;
  resetAll: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const STORAGE_KEY = "nutriplan_data";

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function saveToStorage(data: any) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
}

export function UserProvider({ children }: { children: ReactNode }) {
  const stored = loadFromStorage();

  const [profile, setProfileState] = useState<UserProfile | null>(stored?.profile || null);
  const [weeklyPlan, setWeeklyPlanState] = useState<WeeklyPlan | null>(stored?.weeklyPlan || null);
  const [weightHistory, setWeightHistory] = useState<WeightEntry[]>(stored?.weightHistory || []);
  const [dailyIntakes, setDailyIntakes] = useState<DailyIntake[]>(stored?.dailyIntakes || []);
  const [waterGlasses, setWaterGlasses] = useState<number>(stored?.waterGlasses || 0);

  useEffect(() => {
    saveToStorage({ profile, weeklyPlan, weightHistory, dailyIntakes, waterGlasses });
  }, [profile, weeklyPlan, weightHistory, dailyIntakes, waterGlasses]);

  const setProfile = (p: UserProfile) => {
    setProfileState(p);
    const plan = generateWeeklyPlan(p);
    setWeeklyPlanState(plan);
  };

  const setWeeklyPlan = (p: WeeklyPlan) => setWeeklyPlanState(p);

  const regeneratePlan = () => {
    if (profile) {
      setWeeklyPlanState(generateWeeklyPlan(profile));
    }
  };

  const addWeightEntry = (entry: WeightEntry) =>
    setWeightHistory(prev => [...prev, entry]);

  const addDailyIntake = (intake: DailyIntake) =>
    setDailyIntakes(prev => [...prev, intake]);

  const resetAll = () => {
    setProfileState(null);
    setWeeklyPlanState(null);
    setWeightHistory([]);
    setDailyIntakes([]);
    setWaterGlasses(0);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <UserContext.Provider value={{
      profile, setProfile,
      weeklyPlan, setWeeklyPlan,
      regeneratePlan,
      weightHistory, addWeightEntry,
      dailyIntakes, addDailyIntake,
      waterGlasses, setWaterGlasses,
      resetAll,
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
}

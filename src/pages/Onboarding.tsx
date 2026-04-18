import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/UserContext";
import {
  Gender, ActivityLevel, FitnessGoal, MealPreference, UserProfile,
  DietMode, Allergy,
} from "@/lib/types";
import {
  ArrowRight, ArrowLeft, User, Ruler, Weight, Activity,
  Target, UtensilsCrossed, Sparkles, ShieldAlert, Dumbbell,
} from "lucide-react";

const activityOptions: { value: ActivityLevel; label: string; desc: string }[] = [
  { value: "sedentary", label: "Sedentary", desc: "Little or no exercise" },
  { value: "light", label: "Lightly Active", desc: "1-3 days/week" },
  { value: "moderate", label: "Moderately Active", desc: "3-5 days/week" },
  { value: "active", label: "Very Active", desc: "6-7 days/week" },
  { value: "very_active", label: "Extra Active", desc: "Athlete level" },
];

const goalOptions: { value: FitnessGoal; label: string; emoji: string; desc: string }[] = [
  { value: "weight_loss", label: "Lose Weight", emoji: "🔥", desc: "Reduce body fat" },
  { value: "maintenance", label: "Maintain", emoji: "⚖️", desc: "Stay as you are" },
  { value: "weight_gain", label: "Gain Weight", emoji: "📈", desc: "Increase body weight" },
  { value: "muscle_building", label: "Build Muscle", emoji: "💪", desc: "Gain lean mass" },
];

const prefOptions: { value: MealPreference; label: string; emoji: string }[] = [
  { value: "veg", label: "Vegetarian", emoji: "🥦" },
  { value: "egg", label: "Egg-etarian", emoji: "🥚" },
  { value: "non_veg", label: "Non-Vegetarian", emoji: "🍗" },
];

const allergyOptions: { value: Allergy; label: string; emoji: string }[] = [
  { value: "lactose", label: "Lactose Intolerance", emoji: "🥛" },
  { value: "gluten", label: "Gluten Allergy", emoji: "🌾" },
  { value: "nut", label: "Nut Allergy", emoji: "🥜" },
  { value: "seafood", label: "Seafood Allergy", emoji: "🦐" },
  { value: "egg", label: "Egg Intolerance", emoji: "🥚" },
  { value: "other", label: "Other", emoji: "⚠️" },
];

const dietModeOptions: { value: DietMode; label: string; emoji: string; desc: string }[] = [
  { value: "balanced", label: "Balanced Diet", emoji: "⚖️", desc: "Well-rounded macros" },
  { value: "high_protein", label: "High Protein", emoji: "🥩", desc: "Protein-rich meals" },
  { value: "keto", label: "Low Carb / Keto", emoji: "🥑", desc: "Healthy fats, low carbs" },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const { setProfile, resetAll } = useUser();
  const [step, setStep] = useState(0);

  useEffect(() => {
    resetAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [age, setAge] = useState(25);
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(70);
  const [gender, setGender] = useState<Gender>("male");
  const [activity, setActivity] = useState<ActivityLevel>("moderate");
  const [goal, setGoal] = useState<FitnessGoal>("maintenance");
  const [preference, setPreference] = useState<MealPreference>("veg");
  const [allergies, setAllergies] = useState<Allergy[]>([]);
  const [customAllergy, setCustomAllergy] = useState("");
  const [dietMode, setDietMode] = useState<DietMode>("balanced");

  const totalSteps = 6;

  const toggleAllergy = (a: Allergy) => {
    setAllergies(prev =>
      prev.includes(a) ? prev.filter(x => x !== a) : [...prev, a]
    );
  };

  const handleSubmit = () => {
    const profile: UserProfile = {
      age, height, weight, gender,
      activityLevel: activity,
      fitnessGoal: goal,
      mealPreference: preference,
      allergies,
      customAllergy: customAllergy || undefined,
      dietMode,
    };
    setProfile(profile);
    navigate("/meal-plan");
  };

  const canNext = () => {
    if (step === 0) return age > 0 && height > 0 && weight > 0;
    return true;
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">Step {step + 1} of {totalSteps}</span>
            <span className="text-sm font-medium text-primary">{Math.round(((step + 1) / totalSteps) * 100)}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full gradient-hero rounded-full"
              animate={{ width: `${((step + 1) / totalSteps) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
            className="bg-card rounded-3xl shadow-card border border-border/50 p-6 md:p-8"
          >
            {step === 0 && (
              <div className="space-y-6">
                <div className="text-center mb-2">
                  <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mx-auto mb-4">
                    <User className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h2 className="font-display text-2xl font-black text-card-foreground">About You</h2>
                  <p className="text-sm text-muted-foreground mt-1">Basic info to calculate your needs</p>
                </div>

                {/* Gender */}
                <div>
                  <label className="text-sm font-medium text-card-foreground mb-2 block">Gender</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(["male", "female", "other"] as Gender[]).map(g => (
                      <button
                        key={g}
                        onClick={() => setGender(g)}
                        className={`py-2.5 rounded-xl text-sm font-medium transition-all border ${
                          gender === g
                            ? "bg-primary/10 text-primary border-primary/30"
                            : "bg-muted/50 text-muted-foreground border-transparent hover:bg-muted"
                        }`}
                      >
                        {g === "male" ? "👨 Male" : g === "female" ? "👩 Female" : "🧑 Other"}
                      </button>
                    ))}
                  </div>
                </div>

                <InputField icon={<User className="w-4 h-4" />} label="Age" value={age} onChange={setAge} unit="years" min={10} max={100} />
                <InputField icon={<Ruler className="w-4 h-4" />} label="Height" value={height} onChange={setHeight} unit="cm" min={100} max={250} />
                <InputField icon={<Weight className="w-4 h-4" />} label="Weight" value={weight} onChange={setWeight} unit="kg" min={30} max={250} />
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div className="text-center mb-2">
                  <div className="w-16 h-16 rounded-2xl gradient-warm flex items-center justify-center mx-auto mb-4">
                    <Activity className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h2 className="font-display text-2xl font-black text-card-foreground">Activity Level</h2>
                  <p className="text-sm text-muted-foreground mt-1">How active are you typically?</p>
                </div>
                {activityOptions.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setActivity(opt.value)}
                    className={`w-full text-left p-4 rounded-xl border transition-all ${
                      activity === opt.value
                        ? "bg-primary/10 border-primary/30"
                        : "bg-muted/30 border-transparent hover:bg-muted/50"
                    }`}
                  >
                    <span className="font-display font-bold text-sm text-card-foreground">{opt.label}</span>
                    <span className="block text-xs text-muted-foreground mt-0.5">{opt.desc}</span>
                  </button>
                ))}
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div className="text-center mb-2">
                  <div className="w-16 h-16 rounded-2xl gradient-cool flex items-center justify-center mx-auto mb-4">
                    <Target className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h2 className="font-display text-2xl font-black text-card-foreground">Your Goal</h2>
                  <p className="text-sm text-muted-foreground mt-1">What are you working towards?</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {goalOptions.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => setGoal(opt.value)}
                      className={`text-center p-4 rounded-xl border transition-all ${
                        goal === opt.value
                          ? "bg-primary/10 border-primary/30"
                          : "bg-muted/30 border-transparent hover:bg-muted/50"
                      }`}
                    >
                      <span className="text-2xl block mb-1">{opt.emoji}</span>
                      <span className="font-display font-bold text-sm text-card-foreground block">{opt.label}</span>
                      <span className="text-[11px] text-muted-foreground">{opt.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div className="text-center mb-2">
                  <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mx-auto mb-4">
                    <UtensilsCrossed className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h2 className="font-display text-2xl font-black text-card-foreground">Meal Preference</h2>
                  <p className="text-sm text-muted-foreground mt-1">We'll customize your meals accordingly</p>
                </div>
                {prefOptions.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setPreference(opt.value)}
                    className={`w-full flex items-center gap-4 p-5 rounded-xl border transition-all ${
                      preference === opt.value
                        ? "bg-primary/10 border-primary/30"
                        : "bg-muted/30 border-transparent hover:bg-muted/50"
                    }`}
                  >
                    <span className="text-3xl">{opt.emoji}</span>
                    <span className="font-display font-bold text-card-foreground">{opt.label}</span>
                  </button>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <div className="text-center mb-2">
                  <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                    <ShieldAlert className="w-8 h-8 text-destructive" />
                  </div>
                  <h2 className="font-display text-2xl font-black text-card-foreground">Allergies & Intolerances</h2>
                  <p className="text-sm text-muted-foreground mt-1">Select any that apply (optional)</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {allergyOptions.map(opt => (
                    <button
                      key={opt.value}
                      onClick={() => toggleAllergy(opt.value)}
                      className={`flex items-center gap-3 p-4 rounded-xl border transition-all text-left ${
                        allergies.includes(opt.value)
                          ? "bg-destructive/10 border-destructive/30 text-destructive"
                          : "bg-muted/30 border-transparent hover:bg-muted/50"
                      }`}
                    >
                      <span className="text-xl">{opt.emoji}</span>
                      <span className="font-display font-bold text-xs text-card-foreground">{opt.label}</span>
                    </button>
                  ))}
                </div>
                {allergies.includes("other") && (
                  <input
                    type="text"
                    placeholder="Describe your allergy..."
                    value={customAllergy}
                    onChange={e => setCustomAllergy(e.target.value)}
                    className="w-full bg-muted/50 rounded-xl px-4 py-3 text-sm text-card-foreground placeholder:text-muted-foreground outline-none border border-border/50 focus:border-primary/50"
                  />
                )}
              </div>
            )}

            {step === 5 && (
              <div className="space-y-4">
                <div className="text-center mb-2">
                  <div className="w-16 h-16 rounded-2xl gradient-warm flex items-center justify-center mx-auto mb-4">
                    <Dumbbell className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h2 className="font-display text-2xl font-black text-card-foreground">Diet Mode Preference</h2>
                  <p className="text-sm text-muted-foreground mt-1">Choose how your meals are optimized</p>
                </div>
                {dietModeOptions.map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setDietMode(opt.value)}
                    className={`w-full flex items-center gap-4 p-5 rounded-xl border transition-all ${
                      dietMode === opt.value
                        ? "bg-primary/10 border-primary/30"
                        : "bg-muted/30 border-transparent hover:bg-muted/50"
                    }`}
                  >
                    <span className="text-3xl">{opt.emoji}</span>
                    <div className="text-left">
                      <span className="font-display font-bold text-card-foreground block">{opt.label}</span>
                      <span className="text-xs text-muted-foreground">{opt.desc}</span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Navigation buttons */}
        <div className="flex justify-between mt-6">
          {step > 0 ? (
            <Button variant="ghost" onClick={() => setStep(s => s - 1)}>
              <ArrowLeft className="w-4 h-4 mr-1" /> Back
            </Button>
          ) : (
            <div />
          )}

          {step < totalSteps - 1 ? (
            <Button
              variant="hero"
              onClick={() => setStep(s => s + 1)}
              disabled={!canNext()}
              className="rounded-full px-6"
            >
              Next <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button
              variant="hero"
              onClick={handleSubmit}
              className="rounded-full px-8"
            >
              <Sparkles className="w-4 h-4 mr-1" /> Generate My Plan
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

function InputField({
  icon, label, value, onChange, unit, min, max,
}: {
  icon: React.ReactNode; label: string; value: number;
  onChange: (v: number) => void; unit: string; min: number; max: number;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-card-foreground mb-2 flex items-center gap-2">
        {icon} {label}
      </label>
      <div className="flex items-center gap-3">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={e => onChange(Number(e.target.value))}
          className="flex-1 accent-primary h-2"
        />
        <div className="flex items-center gap-1 bg-muted/50 rounded-lg px-3 py-2 min-w-[80px]">
          <input
            type="number"
            value={value}
            onChange={e => {
              const v = Number(e.target.value);
              if (v >= min && v <= max) onChange(v);
            }}
            className="w-12 bg-transparent text-center text-sm font-bold text-card-foreground outline-none"
          />
          <span className="text-xs text-muted-foreground">{unit}</span>
        </div>
      </div>
    </div>
  );
}

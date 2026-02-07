import { useState } from "react";
import { motion } from "framer-motion";
import { useUser } from "@/context/UserContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Bot, Send, Sparkles, MessageCircle, ChevronDown } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const QUICK_QUESTIONS = [
  "How can I increase protein?",
  "Best snack for fat loss?",
  "How much water should I drink?",
  "Is skipping meals bad?",
  "How to reduce sugar cravings?",
  "Best pre-workout food?",
];

function getCoachResponse(question: string, profile: any): string {
  const q = question.toLowerCase();

  if (q.includes("protein")) {
    const tips = profile?.mealPreference === "veg"
      ? "Great question! As a vegetarian, focus on paneer, lentils, chickpeas, Greek yogurt, quinoa, tofu, and soy products. Aim for 1.6-2.2g per kg of bodyweight if building muscle."
      : "Excellent question! Include chicken breast, eggs, fish, Greek yogurt, and legumes in each meal. Aim for 1.6-2.2g per kg of bodyweight for muscle building.";
    return tips;
  }

  if (q.includes("snack") && q.includes("fat")) {
    return "For fat loss snacking, try: boiled eggs, cucumber with hummus, a handful of almonds (15-20), Greek yogurt with berries, or apple slices with peanut butter. Keep snacks under 200 calories and protein-rich!";
  }

  if (q.includes("water")) {
    const weight = profile?.weight || 70;
    const glasses = Math.round(weight * 0.033 * 4); // ~250ml glasses
    return `Based on your weight (${weight}kg), aim for about ${glasses} glasses (250ml each) of water daily. Increase by 2-3 glasses on workout days. Staying hydrated boosts metabolism by up to 30%!`;
  }

  if (q.includes("skip") && q.includes("meal")) {
    return "Skipping meals can slow your metabolism and lead to overeating later. If you're trying to lose weight, it's better to eat smaller, balanced meals throughout the day. If you skip occasionally, make sure your next meal is nutrient-dense, not a binge!";
  }

  if (q.includes("sugar") || q.includes("craving")) {
    return "To fight sugar cravings: 1) Eat protein with every meal, 2) Stay hydrated — thirst mimics hunger, 3) Try dark chocolate (70%+) instead of candy, 4) Get enough sleep — tiredness increases cravings, 5) Have fruit when you crave sweets. It works!";
  }

  if (q.includes("pre-workout") || q.includes("before workout")) {
    return "Eat 30-60 mins before working out: a banana with peanut butter, oats with berries, or toast with egg. Keep it light — carbs for energy + a little protein. Avoid heavy, fatty foods that slow digestion!";
  }

  if (q.includes("cheat") || q.includes("treat")) {
    return "Cheat meals are fine once a week! The key is not turning a cheat meal into a cheat day. Choose healthier versions of your cravings — dark chocolate over milk, baked over fried. Our app's Cheat Snack feature gives you smart alternatives!";
  }

  if (q.includes("keto")) {
    return "On keto, aim for 70% fats, 25% protein, 5% carbs. Focus on avocado, nuts, olive oil, fatty fish, eggs, and non-starchy vegetables. Avoid bread, rice, pasta, and sugary fruits. Keto flu is normal in the first week — stay hydrated!";
  }

  if (q.includes("weight") && (q.includes("lose") || q.includes("loss"))) {
    return "For sustainable weight loss: 1) Stay in a 400-500 calorie deficit, 2) Prioritize protein to prevent muscle loss, 3) Sleep 7-8 hours, 4) Drink plenty of water, 5) Move more — even walking counts! Consistency beats perfection.";
  }

  if (q.includes("muscle") || q.includes("gain")) {
    return "For muscle building: 1) Eat in a 200-300 calorie surplus, 2) Get 1.6-2.2g protein per kg bodyweight, 3) Lift progressively heavier weights, 4) Sleep 7-9 hours for recovery, 5) Don't skip carbs — they fuel your workouts!";
  }

  return `Great question! Here's my advice: Stay consistent with your ${profile?.fitnessGoal?.replace("_", " ") || "fitness"} goal. Focus on whole foods, adequate protein, and staying hydrated. Small daily improvements lead to big results. Track your meals with NutriPlan and trust the process! 💪`;
}

export default function AICoach() {
  const { profile } = useUser();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: profile
        ? `Hey there! 👋 I'm your AI Nutrition Coach. I see you're working on ${profile.fitnessGoal.replace("_", " ")}. Ask me anything about diet, nutrition, or healthy habits!`
        : "Hey there! 👋 I'm your AI Nutrition Coach. Complete your profile first to get personalized advice, or feel free to ask me general nutrition questions!",
    },
  ]);
  const [input, setInput] = useState("");
  const [showQuickQuestions, setShowQuickQuestions] = useState(true);

  if (!profile) {
    return (
      <div className="container px-4 py-16 text-center">
        <div className="text-6xl mb-4">🤖</div>
        <h2 className="font-display text-2xl font-black text-foreground mb-2">AI Nutrition Coach</h2>
        <p className="text-muted-foreground mb-6">Complete your profile to get personalized coaching.</p>
        <Button variant="hero" onClick={() => navigate("/onboarding")} className="rounded-full px-8">
          Get Started
        </Button>
      </div>
    );
  }

  const handleSend = (text?: string) => {
    const message = text || input.trim();
    if (!message) return;

    const userMsg: Message = { role: "user", content: message };
    const response = getCoachResponse(message, profile);
    const assistantMsg: Message = { role: "assistant", content: response };

    setMessages(prev => [...prev, userMsg, assistantMsg]);
    setInput("");
    setShowQuickQuestions(false);
  };

  return (
    <div className="container px-4 py-6 max-w-2xl mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 rounded-2xl gradient-hero flex items-center justify-center mx-auto mb-3">
          <Bot className="w-8 h-8 text-primary-foreground" />
        </div>
        <h1 className="font-display text-2xl font-black text-foreground">AI Nutrition Coach</h1>
        <p className="text-sm text-muted-foreground mt-1">Your personal diet assistant</p>
      </div>

      {/* Daily tip */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="gradient-hero rounded-2xl p-4 mb-6"
      >
        <p className="text-primary-foreground text-sm flex items-center gap-2">
          <Sparkles className="w-4 h-4 flex-shrink-0" />
          <span>
            <strong>Daily Tip:</strong>{" "}
            {profile.fitnessGoal === "weight_loss"
              ? "Eating slowly helps you feel full faster — try putting your fork down between bites!"
              : profile.fitnessGoal === "muscle_building"
              ? "Distribute your protein intake across 4-5 meals for maximum muscle protein synthesis!"
              : profile.fitnessGoal === "weight_gain"
              ? "Add calorie-dense foods like nuts, avocado, and olive oil to increase intake without feeling overly full."
              : "Consistency is more important than perfection. One off day won't ruin your progress!"}
          </span>
        </p>
      </motion.div>

      {/* Chat messages */}
      <div className="space-y-4 mb-4 max-h-[50vh] overflow-y-auto">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                msg.role === "user"
                  ? "gradient-hero text-primary-foreground rounded-br-md"
                  : "bg-muted/50 text-card-foreground border border-border/50 rounded-bl-md"
              }`}
            >
              {msg.role === "assistant" && (
                <div className="flex items-center gap-1.5 mb-1.5">
                  <Bot className="w-3.5 h-3.5 text-primary" />
                  <span className="text-xs font-bold text-primary">AI Coach</span>
                </div>
              )}
              {msg.content}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick questions */}
      {showQuickQuestions && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-4"
        >
          <button
            onClick={() => setShowQuickQuestions(!showQuickQuestions)}
            className="text-xs text-muted-foreground mb-2 flex items-center gap-1"
          >
            <MessageCircle className="w-3 h-3" /> Quick questions
            <ChevronDown className="w-3 h-3" />
          </button>
          <div className="flex flex-wrap gap-2">
            {QUICK_QUESTIONS.map(q => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="text-xs bg-primary/10 text-primary px-3 py-1.5 rounded-full hover:bg-primary/20 transition-colors font-medium"
              >
                {q}
              </button>
            ))}
          </div>
        </motion.div>
      )}

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Ask me about nutrition, diet tips..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
          className="flex-1 bg-card rounded-xl px-4 py-3 text-sm text-card-foreground placeholder:text-muted-foreground outline-none border border-border/50 focus:border-primary/50"
        />
        <Button
          variant="hero"
          onClick={() => handleSend()}
          disabled={!input.trim()}
          className="rounded-xl px-4"
        >
          <Send className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { SignInButton, SignedIn, SignedOut } from "@clerk/clerk-react";
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/UserContext";
import FeatureCard from "@/components/FeatureCard";
import {
  Sparkles, UtensilsCrossed, ShoppingCart, BarChart3,
  Bell, ArrowRight, Heart, Leaf, Zap, Shield
} from "lucide-react";
import heroImage from "@/assets/hero-food.jpg";

const features = [
  { icon: Sparkles, title: "AI-Powered Plans", description: "Get personalized meal plans generated from your goals, preferences, and dietary needs.", gradient: "gradient-hero" },
  { icon: UtensilsCrossed, title: "Smart Meal Swaps", description: "Don't like a meal? Swap it instantly with one click and get a new recommendation.", gradient: "gradient-warm" },
  { icon: ShoppingCart, title: "Auto Grocery List", description: "Weekly grocery lists generated automatically with quantities and categories.", gradient: "gradient-cool" },
  { icon: BarChart3, title: "Track Progress", description: "Monitor calories, macros, weight, and water intake with visual dashboards.", gradient: "gradient-hero" },
  { icon: Bell, title: "Smart Reminders", description: "Meal reminders, water intake nudges, and motivational health tips.", gradient: "gradient-warm" },
  { icon: Shield, title: "Private & Safe", description: "No login required for basic usage. Your data stays on your device.", gradient: "gradient-cool" },
];

const steps = [
  { num: "1", title: "Tell Us About You", desc: "Enter your age, weight, height, and goals.", emoji: "📋" },
  { num: "2", title: "Get Your Plan", desc: "AI generates your personalized weekly meal plan.", emoji: "🤖" },
  { num: "3", title: "Cook & Track", desc: "Follow recipes, track progress, and reach your goals.", emoji: "🎯" },
];

export default function Index() {
  const { profile } = useUser();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
        <div className="container relative z-10 px-4 pt-12 pb-16 md:pt-20 md:pb-24">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                AI-Powered Nutrition
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-4 text-foreground">
                Eat Smart,{" "}
                <span className="text-gradient">Live Better</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
                Your personal AI nutritionist. Get customized meal plans, easy recipes,
                auto-generated grocery lists, and progress tracking — all in one place.
              </p>
              <div className="flex flex-wrap gap-3">
                <SignedIn>
                  <Button variant="hero" size="lg" className="rounded-full px-8" onClick={() => navigate("/dashboard")}>
                    Continue to Dashboard
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                </SignedIn>
                <SignedOut>
                  <Link to="/onboarding">
                    <Button variant="hero" size="lg" className="rounded-full px-8">
                      Get Started Free
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                  <SignInButton mode="modal" forceRedirectUrl="/dashboard">
                    <Button variant="outline" size="lg" className="rounded-full px-8">
                      Log In
                    </Button>
                  </SignInButton>
                </SignedOut>
              </div>
              <div className="flex items-center gap-6 mt-8 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Leaf className="w-4 h-4 text-primary" /> Veg & Non-Veg</span>
                <span className="flex items-center gap-1"><Zap className="w-4 h-4 text-accent" /> Instant Plans</span>
                <span className="flex items-center gap-1"><Shield className="w-4 h-4 text-info" /> 100% Private</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-hero">
                <img
                  src={heroImage}
                  alt="Colorful healthy meal prep with fresh vegetables and proteins"
                  className="w-full h-[300px] md:h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              </div>
              {/* Floating cards */}
              {profile ? (
                 <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="absolute -bottom-4 -left-4"
                >
                  <Link to="/dashboard" className="block bg-card rounded-2xl shadow-card p-3 border border-border/50 flex flex-col gap-1 hover:border-primary/50 transition-colors cursor-pointer group">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider group-hover:text-primary transition-colors">Active Profile</p>
                      <ArrowRight className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">🎯</span>
                      <div>
                        <p className="text-xs font-bold text-card-foreground capitalize">{profile.fitnessGoal.replace('_', ' ')}</p>
                        <p className="text-[10px] text-muted-foreground">{profile.mealPreference.toUpperCase()}</p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="absolute -bottom-4 -left-4 bg-card rounded-2xl shadow-card p-3 border border-border/50"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🔥</span>
                    <div>
                      <p className="text-xs font-bold text-card-foreground">1,850 cal</p>
                      <p className="text-[10px] text-muted-foreground">Daily target</p>
                    </div>
                  </div>
                </motion.div>
              )}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 3, delay: 1.5 }}
                className="absolute -top-2 -right-2 bg-card rounded-2xl shadow-card p-3 border border-border/50"
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">💪</span>
                  <div>
                    <p className="text-xs font-bold text-card-foreground">120g protein</p>
                    <p className="text-[10px] text-muted-foreground">On track!</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-16 md:py-20 bg-muted/30">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-black text-foreground mb-3">
              How It Works
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">Three simple steps to your personalized nutrition journey.</p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center bg-card rounded-2xl p-6 shadow-card border border-border/50"
              >
                <div className="text-4xl mb-3">{step.emoji}</div>
                <div className="w-8 h-8 rounded-full gradient-hero flex items-center justify-center mx-auto mb-3">
                  <span className="text-sm font-bold text-primary-foreground">{step.num}</span>
                </div>
                <h3 className="font-display font-bold text-card-foreground mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-20">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl font-black text-foreground mb-3">
              Everything You Need
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">Powerful features to make healthy eating effortless.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="container px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="gradient-hero rounded-3xl p-8 md:p-12 text-center"
          >
            <h2 className="font-display text-3xl md:text-4xl font-black text-primary-foreground mb-4">
              Start Your Health Journey Today
            </h2>
            <SignedIn>
              <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
                You are logged in! Head to the dashboard to track your journey.
              </p>
              <Button size="lg" className="rounded-full px-10 bg-card text-primary hover:bg-card/90 font-display font-bold text-base shadow-card" onClick={() => navigate("/dashboard")}>
                View My Dashboard
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </SignedIn>
            <SignedOut>
              <p className="text-primary-foreground/80 mb-8 max-w-lg mx-auto">
                Sign in to secure your personalized meal plan and dashboard.
              </p>
              <SignInButton mode="modal" forceRedirectUrl="/dashboard">
                <Button size="lg" className="rounded-full px-10 bg-card text-primary hover:bg-card/90 font-display font-bold text-base shadow-card">
                  Log In To Start
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </SignInButton>
            </SignedOut>
          </motion.div>
        </div>
      </section>

      {/* Disclaimer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container px-4 text-center">
          <p className="text-xs text-muted-foreground max-w-lg mx-auto">
            ⚠️ <strong>Disclaimer:</strong> NutriPlan provides general nutrition guidance only and is not a substitute
            for professional medical advice, diagnosis, or treatment. Always consult a healthcare professional
            before making significant dietary changes.
          </p>
          <p className="text-xs text-muted-foreground mt-2">© 2026 NutriPlan. Your data stays on your device.</p>
        </div>
      </footer>
    </div>
  );
}

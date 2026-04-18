import { useLocation, Link, useNavigate } from "react-router-dom";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/clerk-react";
import { motion } from "framer-motion";
import { Home, UtensilsCrossed, ShoppingCart, BarChart3, Bot, LogOut } from "lucide-react";
import { ReactNode } from "react";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";

const navItems = [
  { path: "/meal-plan", label: "Meals", icon: UtensilsCrossed },
  { path: "/grocery-list", label: "Grocery", icon: ShoppingCart },
  { path: "/dashboard", label: "Progress", icon: BarChart3 },
  { path: "/ai-coach", label: "Coach", icon: Bot },
];

export default function Layout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, resetAll } = useUser();

  const handleLogout = () => {
    resetAll();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top header */}
      <header className="sticky top-0 z-50 glass border-b border-border/50">
        <div className="container flex items-center justify-between h-14 px-4">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🥗</span>
            <span className="font-display font-bold text-lg text-foreground">
              Nutri<span className="text-primary">Plan</span>
            </span>
          </Link>
          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map(item => {
              const active = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              );
            })}
            
            <div className="ml-4 pl-4 border-l border-border/50 flex items-center">
              <SignedOut>
                <SignInButton mode="modal">
                  <Button variant="outline" size="sm" className="rounded-full">
                    Log In
                  </Button>
                </SignInButton>
              </SignedOut>
              <SignedIn>
                <UserButton />
              </SignedIn>
            </div>
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="pb-20 md:pb-8">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden glass border-t border-border/50">
        <div className="flex items-center justify-around h-16 px-2">
          <MobileNavItem path="/" icon={Home} label="Home" active={location.pathname === "/"} />
          {navItems.map(item => (
            <MobileNavItem
              key={item.path}
              path={item.path}
              icon={item.icon}
              label={item.label}
              active={location.pathname === item.path}
            />
          ))}
        </div>
      </nav>
    </div>
  );
}

function MobileNavItem({
  path, icon: Icon, label, active,
}: {
  path: string; icon: typeof Home; label: string; active: boolean;
}) {
  return (
    <Link to={path} className="relative flex flex-col items-center gap-0.5 py-1 px-3">
      {active && (
        <motion.div
          layoutId="nav-indicator"
          className="absolute -top-0.5 w-8 h-1 rounded-full gradient-hero"
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
        />
      )}
      <Icon className={`w-5 h-5 transition-colors ${active ? "text-primary" : "text-muted-foreground"}`} />
      <span className={`text-[10px] font-medium ${active ? "text-primary" : "text-muted-foreground"}`}>
        {label}
      </span>
    </Link>
  );
}

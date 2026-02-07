import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "@/context/UserContext";
import Layout from "@/components/Layout";
import Index from "./pages/Index";
import Onboarding from "./pages/Onboarding";
import MealPlan from "./pages/MealPlan";
import GroceryList from "./pages/GroceryList";
import Dashboard from "./pages/Dashboard";
import AICoach from "./pages/AICoach";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <UserProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/meal-plan" element={<MealPlan />} />
              <Route path="/grocery-list" element={<GroceryList />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/ai-coach" element={<AICoach />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </UserProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

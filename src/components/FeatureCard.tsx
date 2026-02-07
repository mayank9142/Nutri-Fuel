import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
  gradient?: string;
}

export default function FeatureCard({ icon: Icon, title, description, index, gradient }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group bg-card rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-all duration-300 border border-border/50"
    >
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${gradient || "gradient-hero"} transition-transform group-hover:scale-110 duration-300`}>
        <Icon className="w-6 h-6 text-primary-foreground" />
      </div>
      <h3 className="font-display font-bold text-lg text-card-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
  );
}

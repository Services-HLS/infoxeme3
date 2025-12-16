import { Link } from "react-router-dom";
import { ArrowRight, LucideIcon, Sparkles } from "lucide-react";

interface HealthCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  aiPowered?: boolean;
  delay?: number;
}

export const HealthCard = ({ title, description, icon: Icon, path, aiPowered = false, delay = 0 }: HealthCardProps) => {
  return (
    <Link
      to={path}
      className="group relative block bg-card rounded-2xl p-6 border border-border card-hover shadow-elegant overflow-hidden opacity-0 animate-fade-up"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "forwards" }}
    >
      {aiPowered && (
        <div className="absolute top-4 right-4 flex items-center gap-1 px-3 py-1 rounded-full bg-gold-light text-gold text-xs font-medium">
          <Sparkles className="w-3 h-3" />
          AI Powered
        </div>
      )}
      <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-7 h-7 text-primary-foreground" />
      </div>
      <h3 className="font-serif text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
        {description}
      </p>
      <div className="flex items-center gap-2 text-primary font-medium text-sm">
        <span>View Details</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
};

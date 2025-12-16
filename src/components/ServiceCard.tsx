import { Link } from "react-router-dom";
import { ArrowRight, LucideIcon } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  featured?: boolean;
  delay?: number;
}

export const ServiceCard = ({ title, description, icon: Icon, path, featured = false, delay = 0 }: ServiceCardProps) => {
  return (
    <Link
      to={path}
      className={`group block rounded-2xl p-8 card-hover opacity-0 animate-fade-up ${
        featured
          ? "gradient-bg text-primary-foreground"
          : "bg-card border border-border shadow-elegant"
      }`}
      style={{ animationDelay: `${delay}ms`, animationFillMode: "forwards" }}
    >
      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 ${
        featured ? "bg-primary-foreground/20" : "bg-teal-light"
      }`}>
        <Icon className={`w-8 h-8 ${featured ? "text-primary-foreground" : "text-teal"}`} />
      </div>
      <h3 className={`font-serif text-2xl font-semibold mb-3 ${
        featured ? "" : "group-hover:text-primary transition-colors"
      }`}>
        {title}
      </h3>
      <p className={`leading-relaxed mb-6 ${
        featured ? "text-primary-foreground/80" : "text-muted-foreground"
      }`}>
        {description}
      </p>
      <div className={`flex items-center gap-2 font-medium ${
        featured ? "text-primary-foreground" : "text-primary"
      }`}>
        <span>Explore Service</span>
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </div>
    </Link>
  );
};

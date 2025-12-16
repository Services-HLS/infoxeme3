import { useState, useId } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, LucideIcon, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ExpandableItem {
  title: string;
  description: string;
  icon: LucideIcon;
  path: string;
  aiPowered?: boolean;
}

interface ExpandableSectionProps {
  categoryTitle: string;
  categoryDescription: string;
  categoryIcon: LucideIcon;
  items: ExpandableItem[];
  accentColor?: "primary" | "gold";
}

export const ExpandableSection = ({
  categoryTitle,
  categoryDescription,
  categoryIcon: CategoryIcon,
  items,
  accentColor = "primary",
}: ExpandableSectionProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentId = useId();
  const triggerId = useId();

  const toggleExpanded = () => {
    setIsExpanded((prev) => !prev);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleExpanded();
    }
  };

  return (
    <div className="relative">
      {/* Main Category Card */}
      <div
        role="button"
        tabIndex={0}
        id={triggerId}
        aria-expanded={isExpanded}
        aria-controls={contentId}
        onClick={toggleExpanded}
        onKeyDown={handleKeyDown}
        className={cn(
          "group cursor-pointer bg-card rounded-3xl p-8 border border-border shadow-elegant",
          "transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-elegant-lg",
          "focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
          isExpanded && "ring-2 ring-primary/20"
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-5">
            <div
              className={cn(
                "w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0",
                "transition-transform duration-300 group-hover:scale-110",
                accentColor === "gold" ? "bg-gold-light" : "bg-sky-light"
              )}
            >
              <CategoryIcon
                className={cn(
                  "w-8 h-8",
                  accentColor === "gold" ? "text-gold" : "text-primary"
                )}
              />
            </div>
            <div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold mb-2 group-hover:text-primary transition-colors">
                {categoryTitle}
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-xl">
                {categoryDescription}
              </p>
            </div>
          </div>
          <div
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-muted/50",
              "transition-all duration-300"
            )}
          >
            <span className="text-sm font-medium text-muted-foreground hidden sm:inline">
              {isExpanded ? "Collapse" : "Expand"}
            </span>
            <ChevronDown
              className={cn(
                "w-5 h-5 text-muted-foreground transition-transform duration-300",
                isExpanded && "rotate-180"
              )}
            />
          </div>
        </div>
      </div>

      {/* Expanded Content */}
      <div
        id={contentId}
        role="region"
        aria-labelledby={triggerId}
        aria-live="polite"
        className={cn(
          "grid transition-all duration-300 ease-out",
          isExpanded
            ? "grid-rows-[1fr] opacity-100 mt-6"
            : "grid-rows-[0fr] opacity-0 mt-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item, index) => (
              <Link
                key={item.title}
                to={item.path}
                className={cn(
                  "group/item bg-card rounded-2xl p-6 border border-border shadow-elegant",
                  "transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-elegant-lg",
                  "opacity-0 animate-fade-up"
                )}
                style={{
                  animationDelay: `${index * 75}ms`,
                  animationFillMode: "forwards",
                }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0",
                      "transition-transform duration-300 group-hover/item:scale-110",
                      item.aiPowered ? "bg-gold-light" : "bg-sky-light"
                    )}
                  >
                    <item.icon
                      className={cn(
                        "w-6 h-6",
                        item.aiPowered ? "text-gold" : "text-primary"
                      )}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-serif text-lg font-semibold group-hover/item:text-primary transition-colors truncate">
                        {item.title}
                      </h4>
                      {item.aiPowered && (
                        <span className="px-2 py-0.5 rounded-full bg-gold-light text-gold text-xs font-medium flex-shrink-0">
                          AI
                        </span>
                      )}
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-3 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-1 text-primary text-sm font-medium">
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 group-hover/item:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

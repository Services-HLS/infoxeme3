import { Link } from "react-router-dom";
import { SectionHeader } from "@/components/SectionHeader";
import { HealthCard } from "@/components/HealthCard";
import { Button } from "@/components/ui/button";
import { 
  Brain,
  Bot,
  Sparkles,
  Users,
  Headphones,
  FileStack,
  MessageSquare,
  Settings,
  ArrowRight,
  CheckCircle2,
  Star
} from "lucide-react";

const healthSolutions = [
  { 
    title: "Robotic Process Automation (RPA)", 
    description: "Automate repetitive healthcare tasks with intelligent RPA solutions. Reduce manual work and errors while improving efficiency.", 
    icon: Bot, 
    path: "/health-sector/rpa",
    aiPowered: true
  },
  { 
    title: "AI-Assisted & Copilot", 
    description: "AI-powered assistance for clinical decision support, documentation, and workflow optimization.", 
    icon: Brain, 
    path: "/health-sector/ai-copilot",
    aiPowered: true
  },
  { 
    title: "Agentic AI", 
    description: "Autonomous AI agents for complex healthcare workflow management. Let AI handle multi-step processes intelligently.", 
    icon: Sparkles, 
    path: "/health-sector/agentic-ai",
    aiPowered: true
  },
  { 
    title: "RCM Automation Community", 
    description: "Join our community of healthcare RCM professionals. Share best practices and access exclusive resources.", 
    icon: Users, 
    path: "/health-sector/rcm-community",
    aiPowered: false
  },
  { 
    title: "Consulting Services", 
    description: "Expert healthcare IT consulting to guide your automation journey and maximize ROI.", 
    icon: MessageSquare, 
    path: "/health-sector/consulting",
    aiPowered: false
  },
  { 
    title: "Managed Service Program", 
    description: "Comprehensive managed services for healthcare automation. We handle operations while you focus on patients.", 
    icon: Headphones, 
    path: "/health-sector/managed-program",
    aiPowered: false
  },
  { 
    title: "300+ Automation Templates", 
    description: "Jump-start your automation with pre-built templates covering RCM, clinical workflows, and admin processes.", 
    icon: FileStack, 
    path: "/health-sector/templates",
    aiPowered: true
  },
];

const stats = [
  { value: "300+", label: "Automation Templates" },
  { value: "50%", label: "Average Cost Reduction" },
  { value: "10,000+", label: "Healthcare Professionals" },
  { value: "99.9%", label: "Accuracy Rate" },
];

const HealthSector = () => {
  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 gradient-hero">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Health Sector Solutions"
            title="AI-Powered Healthcare Innovation"
            description="Revolutionizing healthcare with intelligent automation and AI-driven solutions. Improve patient outcomes, reduce costs, and enhance operational efficiency."
          />
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {stats.map((stat, index) => (
              <div 
                key={stat.label} 
                className="bg-card rounded-2xl p-6 text-center shadow-elegant opacity-0 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
              >
                <div className="text-2xl md:text-3xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-light text-gold text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              AI-Powered Solutions
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">
              Comprehensive Healthcare Automation
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {healthSolutions.map((solution, index) => (
              <HealthCard key={solution.title} {...solution} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-sky-light to-teal-light rounded-3xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-light text-gold text-sm font-medium mb-4">
                  <Star className="w-4 h-4" />
                  Featured
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4">
                  Transform Your Revenue Cycle
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Our healthcare automation solutions have helped organizations reduce costs by up to 50% while improving accuracy and patient satisfaction.
                </p>
                <div className="space-y-3 mb-8">
                  {[
                    "Automated claim submission and follow-up",
                    "AI-powered denial management",
                    "Real-time eligibility verification",
                    "Intelligent payment posting"
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                <Button variant="gradient" asChild>
                  <Link to="/contact">
                    Learn More
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Bot, title: "Smart Automation", desc: "AI-driven process automation" },
                  { icon: Brain, title: "Intelligent Insights", desc: "Data-driven decision making" },
                  { icon: Settings, title: "Easy Integration", desc: "Works with your existing systems" },
                  { icon: Headphones, title: "Expert Support", desc: "24/7 dedicated assistance" },
                ].map((item) => (
                  <div key={item.title} className="bg-card rounded-2xl p-5 shadow-elegant">
                    <item.icon className="w-8 h-8 text-primary mb-3" />
                    <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                    <p className="text-muted-foreground text-xs">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Healthcare Operations?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Schedule a consultation with our healthcare automation experts and discover the possibilities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gradient" size="lg" asChild>
              <Link to="/contact">
                Book Consultation
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/health-sector/templates">Browse Templates</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HealthSector;

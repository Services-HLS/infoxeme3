import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Brain,
  Bot,
  Sparkles,
  Users,
  Headphones,
  FileStack,
  MessageSquare,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Zap,
  Shield,
  Clock
} from "lucide-react";

const healthData: Record<string, {
  title: string;
  description: string;
  longDescription: string;
  icon: any;
  features: string[];
  benefits: { icon: any; title: string; description: string }[];
  aiPowered: boolean;
}> = {
  "rpa": {
    title: "Robotic Process Automation (RPA)",
    description: "Automate repetitive healthcare tasks with intelligent RPA solutions.",
    longDescription: "Our RPA solutions are designed specifically for healthcare workflows. Automate data entry, claims processing, patient scheduling, and more with intelligent bots that work 24/7 without errors.",
    icon: Bot,
    aiPowered: true,
    features: [
      "Automated claims processing and submission",
      "Patient data entry and verification",
      "Appointment scheduling automation",
      "Insurance eligibility checks",
      "Payment posting and reconciliation",
      "Report generation and distribution"
    ],
    benefits: [
      { icon: Zap, title: "80% Faster Processing", description: "Dramatically reduce processing time for routine tasks" },
      { icon: Shield, title: "99.9% Accuracy", description: "Eliminate human errors in data entry and processing" },
      { icon: Clock, title: "24/7 Operations", description: "Bots work around the clock without breaks" }
    ]
  },
  "ai-copilot": {
    title: "AI-Assisted & Copilot",
    description: "AI-powered assistance for clinical decision support and documentation.",
    longDescription: "Empower your healthcare professionals with AI assistance that enhances decision-making, speeds up documentation, and provides real-time insights. Our AI Copilot works alongside your team to improve efficiency and outcomes.",
    icon: Brain,
    aiPowered: true,
    features: [
      "Clinical decision support",
      "Automated documentation assistance",
      "Medical coding suggestions",
      "Drug interaction alerts",
      "Treatment recommendations",
      "Patient risk assessment"
    ],
    benefits: [
      { icon: Zap, title: "Faster Documentation", description: "Reduce documentation time by up to 50%" },
      { icon: Shield, title: "Better Decisions", description: "AI-powered insights for improved outcomes" },
      { icon: Clock, title: "Real-time Support", description: "Instant assistance when you need it" }
    ]
  },
  "agentic-ai": {
    title: "Agentic AI",
    description: "Autonomous AI agents for complex healthcare workflow management.",
    longDescription: "Our Agentic AI goes beyond simple automation. These intelligent agents can handle complex, multi-step processes autonomously, making decisions and taking actions based on real-time data and predefined rules.",
    icon: Sparkles,
    aiPowered: true,
    features: [
      "Autonomous workflow management",
      "Intelligent task routing",
      "Dynamic decision making",
      "Exception handling",
      "Continuous learning and improvement",
      "Cross-system orchestration"
    ],
    benefits: [
      { icon: Zap, title: "Autonomous Operations", description: "AI handles complex workflows independently" },
      { icon: Shield, title: "Intelligent Decisions", description: "Context-aware decision making in real-time" },
      { icon: Clock, title: "Continuous Improvement", description: "AI learns and improves over time" }
    ]
  },
  "rcm-community": {
    title: "RCM Automation Community Membership",
    description: "Join our community of healthcare RCM professionals.",
    longDescription: "Connect with thousands of healthcare revenue cycle professionals. Share best practices, access exclusive resources, and stay updated on the latest automation trends and technologies.",
    icon: Users,
    aiPowered: false,
    features: [
      "Access to exclusive webinars and workshops",
      "Peer networking opportunities",
      "Best practices library",
      "Early access to new features",
      "Community forums and discussions",
      "Annual member conference"
    ],
    benefits: [
      { icon: Zap, title: "Knowledge Sharing", description: "Learn from peers and industry experts" },
      { icon: Shield, title: "Stay Current", description: "Keep up with industry trends and changes" },
      { icon: Clock, title: "Save Time", description: "Access proven solutions and templates" }
    ]
  },
  "consulting": {
    title: "Healthcare Consulting Services",
    description: "Expert healthcare IT consulting to guide your automation journey.",
    longDescription: "Our healthcare consulting team brings decades of combined experience in healthcare operations and technology. We help you develop and execute automation strategies that deliver measurable results.",
    icon: MessageSquare,
    aiPowered: false,
    features: [
      "Automation readiness assessment",
      "Strategy development and roadmapping",
      "Vendor evaluation and selection",
      "Implementation planning",
      "Change management support",
      "ROI analysis and measurement"
    ],
    benefits: [
      { icon: Zap, title: "Expert Guidance", description: "Benefit from years of healthcare expertise" },
      { icon: Shield, title: "Reduce Risk", description: "Avoid costly mistakes with proven approaches" },
      { icon: Clock, title: "Faster Results", description: "Accelerate your automation journey" }
    ]
  },
  "managed-program": {
    title: "Managed Service Program",
    description: "Comprehensive managed services for healthcare automation.",
    longDescription: "Let our experts manage your healthcare automation operations. We provide 24/7 monitoring, maintenance, and optimization so you can focus on what matters most—patient care.",
    icon: Headphones,
    aiPowered: false,
    features: [
      "24/7 system monitoring",
      "Proactive maintenance and updates",
      "Performance optimization",
      "Issue resolution and support",
      "Regular reporting and analytics",
      "Dedicated account management"
    ],
    benefits: [
      { icon: Zap, title: "Peace of Mind", description: "Expert team managing your automation" },
      { icon: Shield, title: "Maximum Uptime", description: "Proactive monitoring prevents issues" },
      { icon: Clock, title: "Focus on Patients", description: "We handle the technology, you focus on care" }
    ]
  },
  "templates": {
    title: "300+ Automation Templates",
    description: "Pre-built templates for healthcare automation.",
    longDescription: "Jump-start your automation journey with our extensive library of pre-built templates. Covering RCM, clinical workflows, and administrative processes, these templates are ready to deploy and customize.",
    icon: FileStack,
    aiPowered: true,
    features: [
      "Revenue cycle management templates",
      "Clinical workflow templates",
      "Administrative process templates",
      "Compliance and reporting templates",
      "Patient communication templates",
      "Integration templates"
    ],
    benefits: [
      { icon: Zap, title: "Quick Start", description: "Deploy automation in days, not months" },
      { icon: Shield, title: "Proven Solutions", description: "Templates tested in real healthcare environments" },
      { icon: Clock, title: "Customizable", description: "Adapt templates to your specific needs" }
    ]
  }
};

const HealthDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const solution = healthData[slug || ""];

  if (!solution) {
    return (
      <div className="min-h-screen bg-background pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">Solution Not Found</h1>
          <Button asChild>
            <Link to="/health-sector">Back to Health Sector</Link>
          </Button>
        </div>
      </div>
    );
  }

  const Icon = solution.icon;

  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 gradient-hero">
        <div className="container mx-auto px-4">
          <Link to="/health-sector" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Health Sector
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center">
                  <Icon className="w-10 h-10 text-primary-foreground" />
                </div>
                {solution.aiPowered && (
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-light text-gold text-sm font-medium">
                    <Sparkles className="w-4 h-4" />
                    AI Powered
                  </span>
                )}
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">{solution.title}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {solution.longDescription}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="gradient" size="lg" asChild>
                  <Link to="/contact">
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/contact">Learn More</Link>
                </Button>
              </div>
            </div>
            
            <div className="bg-card rounded-3xl p-8 shadow-elegant-lg">
              <h3 className="font-serif text-xl font-semibold mb-6">Key Features</h3>
              <ul className="space-y-4">
                {solution.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12">
            Why Choose This Solution?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {solution.benefits.map((benefit, index) => (
              <div 
                key={benefit.title} 
                className="bg-card rounded-2xl p-8 border border-border shadow-elegant text-center opacity-0 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
              >
                <div className="w-16 h-16 rounded-2xl bg-sky-light flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Healthcare Operations?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Schedule a consultation with our healthcare automation experts today.
          </p>
          <Button variant="gradient" size="lg" asChild>
            <Link to="/contact">
              Book Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default HealthDetail;

import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Cloud, 
  Settings2, 
  Puzzle,
  Headphones,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Zap,
  Shield,
  Clock
} from "lucide-react";

const serviceData: Record<string, {
  title: string;
  description: string;
  longDescription: string;
  icon: any;
  features: string[];
  benefits: { icon: any; title: string; description: string }[];
}> = {
  "managed-services": {
    title: "Managed Services",
    description: "Comprehensive IT management and support for your business operations.",
    longDescription: "Our Managed Services provide end-to-end IT management, allowing you to focus on your core business while we handle your technology needs. From 24/7 monitoring to proactive maintenance, we ensure your systems run smoothly and securely.",
    icon: Headphones,
    features: [
      "24/7 system monitoring and alerting",
      "Help desk support with guaranteed SLAs",
      "Proactive maintenance and patching",
      "Security monitoring and incident response",
      "Backup and disaster recovery",
      "Regular health checks and reporting"
    ],
    benefits: [
      { icon: Zap, title: "Reduce Downtime", description: "Proactive monitoring prevents issues before they impact business" },
      { icon: Shield, title: "Enhanced Security", description: "Continuous security monitoring and rapid incident response" },
      { icon: Clock, title: "Focus on Business", description: "Let us handle IT while you grow your business" }
    ]
  },
  "cloud-infrastructure": {
    title: "Cloud & Infrastructure Support",
    description: "Enterprise-grade cloud solutions and infrastructure optimization.",
    longDescription: "We help you navigate the cloud with confidence. From migration planning to ongoing optimization, our cloud experts ensure you get the most from your infrastructure investment while maintaining security and performance.",
    icon: Cloud,
    features: [
      "Cloud migration strategy and execution",
      "Multi-cloud and hybrid cloud management",
      "Infrastructure as Code implementation",
      "Cost optimization and governance",
      "Performance monitoring and tuning",
      "Cloud security and compliance"
    ],
    benefits: [
      { icon: Zap, title: "Scale Effortlessly", description: "Infrastructure that grows with your business" },
      { icon: Shield, title: "Enterprise Security", description: "Built-in security and compliance controls" },
      { icon: Clock, title: "Reduce Costs", description: "Optimize spending with right-sizing and governance" }
    ]
  },
  "it-consulting": {
    title: "IT & Automation Consulting",
    description: "Strategic consulting for digital transformation and process automation.",
    longDescription: "Our consulting services help you make informed technology decisions that drive business value. We assess your current state, identify opportunities, and create roadmaps for successful digital transformation.",
    icon: Settings2,
    features: [
      "Digital transformation strategy",
      "Process automation assessment",
      "Technology roadmap development",
      "Vendor evaluation and selection",
      "Change management support",
      "ROI analysis and business case development"
    ],
    benefits: [
      { icon: Zap, title: "Informed Decisions", description: "Data-driven recommendations for technology investments" },
      { icon: Shield, title: "Reduce Risk", description: "Expert guidance to avoid costly mistakes" },
      { icon: Clock, title: "Faster Results", description: "Accelerate transformation with proven methodologies" }
    ]
  },
  "application-integration": {
    title: "Application Integration",
    description: "Seamless integration of enterprise applications and data systems.",
    longDescription: "Connect your applications and data for streamlined workflows and better insights. Our integration experts help you break down silos and create a unified technology ecosystem that works seamlessly together.",
    icon: Puzzle,
    features: [
      "API development and management",
      "Enterprise application integration",
      "Data integration and synchronization",
      "Workflow automation",
      "Real-time event processing",
      "Integration platform implementation"
    ],
    benefits: [
      { icon: Zap, title: "Unified Data", description: "Single source of truth across all systems" },
      { icon: Shield, title: "Automated Workflows", description: "Eliminate manual data entry and errors" },
      { icon: Clock, title: "Faster Insights", description: "Real-time data access for better decisions" }
    ]
  }
};

const ServiceDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = serviceData[slug || ""];

  if (!service) {
    return (
      <div className="min-h-screen bg-background pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">Service Not Found</h1>
          <Button asChild>
            <Link to="/services">Back to Services</Link>
          </Button>
        </div>
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 gradient-hero">
        <div className="container mx-auto px-4">
          <Link to="/services" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center mb-6">
                <Icon className="w-10 h-10 text-primary-foreground" />
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">{service.title}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {service.longDescription}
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
              <h3 className="font-serif text-xl font-semibold mb-6">What's Included</h3>
              <ul className="space-y-4">
                {service.features.map((feature) => (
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
            Key Benefits
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {service.benefits.map((benefit, index) => (
              <div 
                key={benefit.title} 
                className="bg-card rounded-2xl p-8 border border-border shadow-elegant text-center opacity-0 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
              >
                <div className="w-16 h-16 rounded-2xl bg-teal-light flex items-center justify-center mx-auto mb-6">
                  <benefit.icon className="w-8 h-8 text-teal" />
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
            Ready to Transform Your Operations?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss how our {service.title} can help you achieve your business goals.
          </p>
          <Button variant="gradient" size="lg" asChild>
            <Link to="/contact">
              Schedule Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetail;

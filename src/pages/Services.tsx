import { Link } from "react-router-dom";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { 
  Cloud, 
  Settings2, 
  Puzzle,
  Headphones,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const services = [
  { 
    title: "Managed Services", 
    description: "Comprehensive IT management and support for your business operations. Our expert team monitors, maintains, and optimizes your IT infrastructure 24/7.", 
    icon: Headphones, 
    path: "/services/managed-services",
    featured: true
  },
  { 
    title: "Cloud & Infrastructure Support", 
    description: "Enterprise-grade cloud solutions and infrastructure optimization. We help you migrate, manage, and scale your cloud infrastructure efficiently.", 
    icon: Cloud, 
    path: "/services/cloud-infrastructure" 
  },
  { 
    title: "IT & Automation Consulting", 
    description: "Strategic consulting for digital transformation and process automation. Our experts guide you through technology decisions that drive business value.", 
    icon: Settings2, 
    path: "/services/it-consulting" 
  },
  { 
    title: "Application Integration", 
    description: "Seamless integration of enterprise applications and data systems. Connect your tools and data for streamlined workflows and better insights.", 
    icon: Puzzle, 
    path: "/services/application-integration" 
  },
];

const whyChooseUs = [
  "24/7 expert support and monitoring",
  "Proven methodologies and best practices",
  "Dedicated account management",
  "Flexible engagement models",
  "Industry-certified professionals",
  "Transparent pricing and SLAs"
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 gradient-hero">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Services"
            title="Expert Services for Digital Excellence"
            description="Partner with our team of experts to accelerate your digital transformation journey. We deliver tailored services that drive measurable business outcomes."
          />
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.title} {...service} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-sky-light text-primary text-sm font-medium mb-4">
                Why Choose Us
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                Trusted by Leading Enterprises
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                With years of experience serving enterprise clients, we understand the unique challenges businesses face in their digital transformation journey.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {whyChooseUs.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-card rounded-3xl p-8 shadow-elegant-lg">
              <h3 className="font-serif text-2xl font-semibold mb-6">Get Started Today</h3>
              <p className="text-muted-foreground mb-6">
                Ready to transform your business? Let's discuss how our services can help you achieve your goals.
              </p>
              <Button variant="gradient" size="lg" className="w-full" asChild>
                <Link to="/contact">
                  Schedule Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

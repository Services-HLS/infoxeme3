import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/SectionHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { ExpandableSection } from "@/components/ExpandableSection";
import { BookDemoSection } from "@/components/BookDemoSection";
import { 
  Building2, 
  CircleDot, 
  Gavel, 
  FileText, 
  Factory, 
  Key,
  Cloud, 
  Settings2, 
  Puzzle,
  Brain,
  Bot,
  Sparkles,
  Users,
  Headphones,
  FileStack,
  ArrowRight,
  CheckCircle2,
  Star,
  Shield,
  Zap,
  Heart
} from "lucide-react";

const productItems = [
  { title: "R360", description: "360-degree revenue cycle management solution for complete financial visibility.", icon: CircleDot, path: "/products/r360" },
  { title: "Auction", description: "Streamlined auction management with real-time bidding and analytics.", icon: Gavel, path: "/products/auction" },
  { title: "Post-Auction", description: "End-to-end post-auction processing and settlement automation.", icon: FileText, path: "/products/post-auction" },
  { title: "Rental", description: "Smart rental property management with tenant portal integration.", icon: Key, path: "/products/rental" },
  { title: "Document Management", description: "Intelligent document organization with AI-powered search and retrieval.", icon: FileStack, path: "/products/document-management" },
  { title: "Manufacturing", description: "Industry 4.0 manufacturing solutions for operational excellence.", icon: Factory, path: "/products/manufacturing" },
];

const healthItems = [
  { title: "Robotic Process Automation", description: "Automate repetitive healthcare tasks with intelligent RPA solutions.", icon: Bot, path: "/health-sector/rpa", aiPowered: true },
  { title: "AI-Assisted & Copilot", description: "AI-powered assistance for clinical decision support and documentation.", icon: Brain, path: "/health-sector/ai-copilot", aiPowered: true },
  { title: "Agentic AI", description: "Autonomous AI agents for complex healthcare workflow management.", icon: Sparkles, path: "/health-sector/agentic-ai", aiPowered: true },
  { title: "RCM Automation Community", description: "Join our community of healthcare automation professionals.", icon: Users, path: "/health-sector/community" },
  { title: "Consulting Services", description: "Strategic healthcare IT consulting for digital transformation.", icon: Shield, path: "/health-sector/consulting" },
  { title: "Managed Service Program", description: "24/7 expert support and monitoring for your healthcare systems.", icon: Headphones, path: "/health-sector/managed-services" },
  { title: "300+ Automation Templates", description: "Pre-built templates for RCM, clinical workflows, and administration.", icon: FileStack, path: "/health-sector/templates" },
];

const services = [
  { title: "Managed Services", description: "Comprehensive IT management and support for your business operations.", icon: Headphones, path: "/services/managed-services", featured: true },
  { title: "Cloud & Infrastructure", description: "Enterprise-grade cloud solutions and infrastructure optimization.", icon: Cloud, path: "/services/cloud-infrastructure" },
  { title: "IT & Automation Consulting", description: "Strategic consulting for digital transformation and process automation.", icon: Settings2, path: "/services/it-consulting" },
  { title: "Application Integration", description: "Seamless integration of enterprise applications and data systems.", icon: Puzzle, path: "/services/application-integration" },
];

const stats = [
  { value: "500+", label: "Enterprise Clients" },
  { value: "99.9%", label: "Uptime Guarantee" },
  { value: "50M+", label: "Transactions Processed" },
  { value: "24/7", label: "Expert Support" },
];

const Index = () => {
  const location = useLocation();
  const [isDemoExpanded, setIsDemoExpanded] = useState(false);

  // Handle scroll to book-demo when triggered
  useEffect(() => {
    if (location.hash === "#book-demo") {
      setTimeout(() => {
        const element = document.getElementById("book-demo");
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
          setIsDemoExpanded(true);
        }
      }, 100);
    }
  }, [location]);

  const scrollToDemo = () => {
    const element = document.getElementById("book-demo");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => setIsDemoExpanded(true), 300);
    }
  };
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative gradient-hero pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Decorative Background Shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-sky/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/10 rounded-full blur-3xl" />
          {/* Wave Shape */}
          <svg className="absolute bottom-0 left-0 right-0 w-full h-32 text-background" preserveAspectRatio="none" viewBox="0 0 1440 120">
            <path fill="currentColor" d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
          </svg>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border text-sm font-medium mb-6 opacity-0 animate-fade-up shadow-elegant">
              <Sparkles className="w-4 h-4 text-gold" />
              <span>Trusted by 500+ Enterprise Clients</span>
            </span>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
              Transform Your Business with{" "}
              <span className="gradient-text">Intelligent Solutions</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto opacity-0 animate-fade-up" style={{ animationDelay: "200ms", animationFillMode: "forwards" }}>
              Empowering enterprises with cutting-edge technology solutions. From AI-powered healthcare automation to comprehensive business management platforms.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center opacity-0 animate-fade-up" style={{ animationDelay: "300ms", animationFillMode: "forwards" }}>
              <Button variant="gradient" size="xl" onClick={scrollToDemo}>
                Book a Demo
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="hero" size="xl" asChild>
                <a href="#products">Explore Solutions</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-b border-border bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center opacity-0 animate-fade-up" style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}>
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 lg:py-28 scroll-mt-24">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Products"
            title="Enterprise Solutions Built for Scale"
            description="Discover our comprehensive suite of products designed to streamline operations and drive growth across industries."
          />
          
          <ExpandableSection
            categoryTitle="Real Estate"
            categoryDescription="Comprehensive real estate management platform for modern property professionals. Click to explore our full suite of property and business solutions."
            categoryIcon={Building2}
            items={productItems}
            accentColor="primary"
          />
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <Link to="/products">
                View All Products
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Health Sector Section */}
      <section id="health-sector" className="py-20 lg:py-28 bg-muted/50 relative overflow-hidden scroll-mt-24">
        {/* Decorative Shapes */}
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-teal/10 rounded-full blur-3xl -translate-x-1/2" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl translate-x-1/2" />
        
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeader
            badge="Health Sector"
            title="AI-Powered Healthcare Innovation"
            description="Revolutionizing healthcare with intelligent automation and AI-driven solutions for improved patient outcomes."
          />
          
          <ExpandableSection
            categoryTitle="Health Solutions"
            categoryDescription="Comprehensive AI-powered healthcare solutions including automation, consulting, and managed services. Click to explore all healthcare offerings."
            categoryIcon={Heart}
            items={healthItems}
            accentColor="gold"
          />
          
          {/* Additional Health Features */}
          <div className="bg-gradient-to-r from-sky-light to-teal-light rounded-3xl p-8 lg:p-12 mt-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-light text-gold text-sm font-medium mb-4">
                  <Star className="w-4 h-4" />
                  Featured
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold mb-4">
                  Transform Healthcare Operations
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Jump-start your healthcare automation journey with our extensive library of pre-built templates covering RCM, clinical workflows, and administrative processes.
                </p>
                <div className="space-y-3 mb-6">
                  {["RCM Automation Templates", "Clinical Workflow Templates", "Administrative Templates", "Compliance & Reporting Templates"].map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary" />
                      <span className="text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                <Button variant="gradient" asChild>
                  <Link to="/health-sector">
                    Explore Templates
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Users, title: "Community Membership", desc: "Join 10,000+ healthcare professionals" },
                  { icon: Headphones, title: "Managed Services", desc: "24/7 expert support and monitoring" },
                  { icon: Shield, title: "Consulting Services", desc: "Strategic healthcare IT consulting" },
                  { icon: Zap, title: "Quick Start", desc: "Deploy solutions in days, not months" },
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
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <Link to="/health-sector">
                View All Health Solutions
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 lg:py-28 relative overflow-hidden scroll-mt-24">
        {/* Decorative Shape */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        
        <div className="container mx-auto px-4 relative z-10">
          <SectionHeader
            badge="Our Services"
            title="Expert Services for Digital Excellence"
            description="Partner with our team of experts to accelerate your digital transformation journey with tailored services."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <ServiceCard key={service.title} {...service} delay={index * 100} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <Link to="/services">
                Explore All Services
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Book a Demo Section */}
      <BookDemoSection 
        isExpanded={isDemoExpanded} 
        onToggle={() => setIsDemoExpanded(!isDemoExpanded)} 
      />

      {/* CTA Section */}
      <section className="py-20 lg:py-28 bg-card border-t border-border relative overflow-hidden">
        {/* Decorative Shape */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-sky/5 to-transparent rounded-full" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold-light text-gold text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Get Started Today
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
              Schedule a personalized demo with our experts and discover how Infozyme can help you achieve your business goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gradient" size="xl" onClick={scrollToDemo}>
                Book a Demo
                <ArrowRight className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="xl" asChild>
                <Link to="/about">Learn About Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;

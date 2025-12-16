import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/SectionHeader";
import { 
  ArrowRight,
  CheckCircle2,
  Users,
  Award,
  Globe,
  Target,
  Heart,
  Lightbulb,
  Shield,
  Zap
} from "lucide-react";

const values = [
  { icon: Target, title: "Excellence", description: "We strive for excellence in every solution we deliver, ensuring quality that exceeds expectations." },
  { icon: Heart, title: "Customer Focus", description: "Our clients' success is our success. We build lasting partnerships based on trust and results." },
  { icon: Lightbulb, title: "Innovation", description: "We continuously innovate to stay ahead of technology trends and deliver cutting-edge solutions." },
  { icon: Shield, title: "Integrity", description: "We operate with transparency and honesty in all our business relationships and practices." },
];

const milestones = [
  { year: "2010", title: "Founded", description: "Infozyme was established with a vision to transform businesses through technology." },
  { year: "2015", title: "Global Expansion", description: "Expanded operations to serve clients across North America, Europe, and Asia." },
  { year: "2020", title: "AI Innovation", description: "Launched our AI-powered healthcare automation platform, revolutionizing the industry." },
  { year: "2024", title: "500+ Clients", description: "Reached milestone of serving over 500 enterprise clients worldwide." },
];

const stats = [
  { value: "14+", label: "Years of Excellence" },
  { value: "500+", label: "Enterprise Clients" },
  { value: "1000+", label: "Projects Delivered" },
  { value: "15+", label: "Countries Served" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 gradient-hero">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="About Us"
            title="Transforming Businesses Through Technology"
            description="For over 14 years, Infozyme has been at the forefront of digital transformation, helping enterprises achieve operational excellence through innovative technology solutions."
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

      {/* Mission Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-sky-light text-primary text-sm font-medium mb-4">
                Our Mission
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
                Empowering Enterprises to Thrive in the Digital Age
              </h2>
              <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
                Our mission is to deliver innovative, reliable, and scalable technology solutions that enable businesses to achieve their full potential. We believe in creating lasting value through partnerships built on trust, expertise, and exceptional service.
              </p>
              <div className="space-y-4">
                {[
                  "Delivering solutions that drive measurable business outcomes",
                  "Building long-term partnerships with our clients",
                  "Continuously investing in innovation and talent",
                  "Maintaining the highest standards of quality and security"
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-sky-light to-teal-light rounded-3xl p-8 lg:p-12">
              <div className="grid grid-cols-2 gap-6">
                {[
                  { icon: Users, label: "Expert Team" },
                  { icon: Award, label: "Industry Awards" },
                  { icon: Globe, label: "Global Reach" },
                  { icon: Zap, label: "Fast Delivery" },
                ].map((item) => (
                  <div key={item.label} className="bg-card rounded-2xl p-6 text-center shadow-elegant">
                    <item.icon className="w-10 h-10 text-primary mx-auto mb-3" />
                    <span className="font-medium text-sm">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Values"
            title="What Drives Us"
            description="Our core values guide everything we do, from how we build solutions to how we serve our clients."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={value.title} 
                className="bg-card rounded-2xl p-6 border border-border shadow-elegant opacity-0 animate-fade-up"
                style={{ animationDelay: `${index * 100}ms`, animationFillMode: "forwards" }}
              >
                <div className="w-14 h-14 rounded-xl bg-sky-light flex items-center justify-center mb-5">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Journey"
            title="Milestones That Define Us"
            description="From our humble beginnings to becoming a global technology partner, here are the key moments in our journey."
          />
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border hidden md:block" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div 
                  key={milestone.year}
                  className={`flex flex-col md:flex-row items-center gap-8 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                    <div 
                      className="bg-card rounded-2xl p-6 shadow-elegant opacity-0 animate-fade-up"
                      style={{ animationDelay: `${index * 150}ms`, animationFillMode: "forwards" }}
                    >
                      <span className="text-2xl font-bold gradient-text">{milestone.year}</span>
                      <h3 className="font-serif text-xl font-semibold mt-2 mb-2">{milestone.title}</h3>
                      <p className="text-muted-foreground">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="w-4 h-4 rounded-full gradient-bg z-10 hidden md:block" />
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Ready to Work with Us?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of enterprises that trust Infozyme to drive their digital transformation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="gradient" size="lg" asChild>
              <Link to="/contact">
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/products">Explore Solutions</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

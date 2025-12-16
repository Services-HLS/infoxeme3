import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  CircleDot, 
  Gavel, 
  FileText, 
  Factory, 
  Key,
  FileStack,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Zap,
  Shield,
  Clock
} from "lucide-react";

const productData: Record<string, {
  title: string;
  description: string;
  longDescription: string;
  icon: any;
  features: string[];
  benefits: { icon: any; title: string; description: string }[];
}> = {
  "real-estate": {
    title: "Real Estate",
    description: "Comprehensive real estate management platform for modern property professionals.",
    longDescription: "Our Real Estate platform provides a complete suite of tools designed to streamline property management, enhance client relationships, and maximize revenue. From listing management to transaction processing, every feature is built with the modern real estate professional in mind.",
    icon: Building2,
    features: [
      "Property listing management with multimedia support",
      "CRM integration for client relationship management",
      "Automated marketing and lead generation",
      "Transaction management and document signing",
      "Analytics and reporting dashboard",
      "Mobile app for agents on the go"
    ],
    benefits: [
      { icon: Zap, title: "Increase Efficiency", description: "Automate routine tasks and focus on closing deals" },
      { icon: Shield, title: "Secure Transactions", description: "End-to-end encryption for all sensitive data" },
      { icon: Clock, title: "Save Time", description: "Reduce administrative work by up to 60%" }
    ]
  },
  "r360": {
    title: "R360",
    description: "360-degree revenue cycle management solution for complete financial visibility.",
    longDescription: "R360 delivers comprehensive revenue cycle management that transforms how healthcare organizations manage their financial operations. With real-time visibility, intelligent automation, and actionable insights, R360 helps maximize revenue while reducing operational costs.",
    icon: CircleDot,
    features: [
      "End-to-end revenue cycle visibility",
      "Automated claim submission and tracking",
      "Denial management and appeals workflow",
      "Real-time financial analytics",
      "Payer contract management",
      "Compliance monitoring and reporting"
    ],
    benefits: [
      { icon: Zap, title: "Faster Collections", description: "Reduce days in A/R by up to 30%" },
      { icon: Shield, title: "Fewer Denials", description: "AI-powered denial prevention" },
      { icon: Clock, title: "Quick Implementation", description: "Go live in weeks, not months" }
    ]
  },
  "auction": {
    title: "Auction",
    description: "Streamlined auction management with real-time bidding and analytics.",
    longDescription: "Our Auction platform provides everything you need to run successful auctions, from catalog management to real-time bidding. Built for scale and performance, it handles everything from small estate sales to major commercial auctions.",
    icon: Gavel,
    features: [
      "Real-time bidding engine",
      "Catalog and inventory management",
      "Buyer registration and verification",
      "Live streaming integration",
      "Mobile bidding app",
      "Post-auction settlement"
    ],
    benefits: [
      { icon: Zap, title: "Higher Participation", description: "Enable bidders worldwide" },
      { icon: Shield, title: "Fraud Prevention", description: "Advanced bidder verification" },
      { icon: Clock, title: "Faster Auctions", description: "Streamlined auction workflows" }
    ]
  },
  "post-auction": {
    title: "Post-Auction",
    description: "End-to-end post-auction processing and settlement automation.",
    longDescription: "Post-Auction simplifies the complex process of settling auctions. From invoice generation to payment collection and title transfer, every step is automated and tracked for maximum efficiency and compliance.",
    icon: FileText,
    features: [
      "Automated invoice generation",
      "Payment processing and reconciliation",
      "Title transfer management",
      "Shipping and logistics coordination",
      "Compliance documentation",
      "Buyer communication portal"
    ],
    benefits: [
      { icon: Zap, title: "Faster Settlement", description: "Close auctions in record time" },
      { icon: Shield, title: "Complete Compliance", description: "Audit-ready documentation" },
      { icon: Clock, title: "Reduced Errors", description: "Automated data validation" }
    ]
  },
  "rental": {
    title: "Rental",
    description: "Smart rental property management with tenant portal integration.",
    longDescription: "Our Rental platform provides landlords and property managers with powerful tools to manage their rental portfolio. From tenant screening to maintenance requests, everything is handled in one intuitive platform.",
    icon: Key,
    features: [
      "Tenant screening and background checks",
      "Online rent collection",
      "Maintenance request management",
      "Tenant communication portal",
      "Lease management and renewals",
      "Financial reporting and analytics"
    ],
    benefits: [
      { icon: Zap, title: "On-time Payments", description: "Automated rent reminders and collection" },
      { icon: Shield, title: "Quality Tenants", description: "Comprehensive screening process" },
      { icon: Clock, title: "Less Vacancy", description: "Streamlined leasing workflow" }
    ]
  },
  "document-management": {
    title: "Document Management System",
    description: "Intelligent document organization with AI-powered search and retrieval.",
    longDescription: "Our Document Management System brings order to your documents with intelligent organization, powerful search, and seamless collaboration. AI-powered features help you find what you need instantly and keep everything organized.",
    icon: FileStack,
    features: [
      "AI-powered document classification",
      "Full-text search and indexing",
      "Version control and audit trails",
      "Secure sharing and collaboration",
      "OCR and data extraction",
      "Integration with business applications"
    ],
    benefits: [
      { icon: Zap, title: "Find Anything Fast", description: "AI search finds documents instantly" },
      { icon: Shield, title: "Stay Compliant", description: "Complete audit trails and retention" },
      { icon: Clock, title: "Work Anywhere", description: "Cloud access from any device" }
    ]
  },
  "manufacturing": {
    title: "Manufacturing",
    description: "Industry 4.0 manufacturing solutions for operational excellence.",
    longDescription: "Our Manufacturing platform brings Industry 4.0 capabilities to your factory floor. From predictive maintenance to supply chain optimization, we help manufacturers achieve operational excellence and reduce costs.",
    icon: Factory,
    features: [
      "Real-time production monitoring",
      "Predictive maintenance algorithms",
      "Quality control automation",
      "Supply chain visibility",
      "Energy consumption optimization",
      "Worker safety monitoring"
    ],
    benefits: [
      { icon: Zap, title: "Higher Output", description: "Optimize production efficiency" },
      { icon: Shield, title: "Less Downtime", description: "Prevent equipment failures" },
      { icon: Clock, title: "Faster Delivery", description: "Streamlined supply chain" }
    ]
  }
};

const ProductDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = productData[slug || ""];

  if (!product) {
    return (
      <div className="min-h-screen bg-background pt-24 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold mb-4">Product Not Found</h1>
          <Button asChild>
            <Link to="/products">Back to Products</Link>
          </Button>
        </div>
      </div>
    );
  }

  const Icon = product.icon;

  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 gradient-hero">
        <div className="container mx-auto px-4">
          <Link to="/products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center mb-6">
                <Icon className="w-10 h-10 text-primary-foreground" />
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">{product.title}</h1>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {product.longDescription}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="gradient" size="lg" asChild>
                  <Link to="/contact">
                    Request Demo
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/contact">Contact Sales</Link>
                </Button>
              </div>
            </div>
            
            <div className="bg-card rounded-3xl p-8 shadow-elegant-lg">
              <h3 className="font-serif text-xl font-semibold mb-6">Key Features</h3>
              <ul className="space-y-4">
                {product.features.map((feature) => (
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
            Why Choose {product.title}?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {product.benefits.map((benefit, index) => (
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
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Schedule a personalized demo to see how {product.title} can transform your operations.
          </p>
          <Button variant="gradient" size="lg" asChild>
            <Link to="/contact">
              Book Your Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;

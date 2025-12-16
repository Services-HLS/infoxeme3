import { Link } from "react-router-dom";
import { SectionHeader } from "@/components/SectionHeader";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { 
  Building2, 
  CircleDot, 
  Gavel, 
  FileText, 
  Factory, 
  Key,
  FileStack,
  ArrowRight
} from "lucide-react";

const products = [
  { 
    title: "Real Estate", 
    description: "Comprehensive real estate management platform for modern property professionals. Manage listings, transactions, and client relationships seamlessly.", 
    icon: Building2, 
    path: "/products/real-estate" 
  },
  { 
    title: "R360", 
    description: "360-degree revenue cycle management solution providing complete financial visibility and actionable insights for healthcare organizations.", 
    icon: CircleDot, 
    path: "/products/r360" 
  },
  { 
    title: "Auction", 
    description: "Streamlined auction management platform with real-time bidding, analytics, and comprehensive auction lifecycle support.", 
    icon: Gavel, 
    path: "/products/auction" 
  },
  { 
    title: "Post-Auction", 
    description: "End-to-end post-auction processing and settlement automation for efficient transaction completion and compliance.", 
    icon: FileText, 
    path: "/products/post-auction" 
  },
  { 
    title: "Rental", 
    description: "Smart rental property management with integrated tenant portals, automated payments, and maintenance tracking.", 
    icon: Key, 
    path: "/products/rental" 
  },
  { 
    title: "Document Management", 
    description: "Intelligent document organization with AI-powered search, version control, and secure collaboration features.", 
    icon: FileStack, 
    path: "/products/document-management" 
  },
  { 
    title: "Manufacturing", 
    description: "Industry 4.0 manufacturing solutions for operational excellence, predictive maintenance, and supply chain optimization.", 
    icon: Factory, 
    path: "/products/manufacturing" 
  },
];

const Products = () => {
  return (
    <div className="min-h-screen bg-background pt-24">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 gradient-hero">
        <div className="container mx-auto px-4">
          <SectionHeader
            badge="Our Products"
            title="Enterprise Solutions Built for Scale"
            description="Discover our comprehensive suite of products designed to streamline operations, enhance productivity, and drive sustainable growth across industries."
          />
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <ProductCard key={product.title} {...product} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 bg-muted/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
            Need a Custom Solution?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Our team can help you build tailored solutions that perfectly fit your unique business requirements.
          </p>
          <Button variant="gradient" size="lg" asChild>
            <Link to="/contact">
              Contact Our Team
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Products;

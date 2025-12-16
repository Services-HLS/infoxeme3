import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  Calendar, 
  Send, 
  CheckCircle2, 
  ChevronDown,
  ChevronUp,
  Sparkles
} from "lucide-react";

interface BookDemoSectionProps {
  isExpanded: boolean;
  onToggle: () => void;
}

export const BookDemoSection = ({ isExpanded, onToggle }: BookDemoSectionProps) => {
  const { toast } = useToast();
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    preferredDate: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [isExpanded]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Demo Request Submitted!",
      description: "Our team will contact you within 24 hours to schedule your demo.",
    });
    
    setFormData({
      name: "",
      email: "",
      company: "",
      phone: "",
      preferredDate: "",
      message: ""
    });
    setIsSubmitting(false);
  };

  const benefits = [
    "30-minute tailored presentation",
    "Q&A with product experts",
    "Custom use case exploration",
    "No commitment required"
  ];

  return (
    <section id="book-demo" className="py-20 lg:py-28 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden scroll-mt-24">
      {/* Decorative Shapes */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-sky/10 rounded-full blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl translate-x-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header Card - Always Visible */}
        <div
          role="button"
          tabIndex={0}
          onClick={onToggle}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onToggle();
            }
          }}
          aria-expanded={isExpanded}
          aria-controls="book-demo-form"
          className="bg-gradient-to-r from-sky-light via-teal-light to-sky-light rounded-3xl p-8 lg:p-12 cursor-pointer transition-all duration-300 hover:shadow-elegant-lg group"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-card flex items-center justify-center flex-shrink-0 shadow-elegant">
                <Calendar className="w-8 h-8 text-primary" />
              </div>
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-light text-gold text-sm font-medium mb-3">
                  <Sparkles className="w-4 h-4" />
                  Get Started Today
                </span>
                <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
                  Book a Personalized Demo
                </h2>
                <p className="text-muted-foreground max-w-xl">
                  See our solutions in action. Our team will walk you through the features most relevant to your business needs.
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 lg:flex-shrink-0">
              <span className="text-sm font-medium text-muted-foreground">
                {isExpanded ? "Close form" : "Open form"}
              </span>
              <div className="w-12 h-12 rounded-full bg-card flex items-center justify-center shadow-elegant transition-transform duration-300 group-hover:scale-110">
                {isExpanded ? (
                  <ChevronUp className="w-6 h-6 text-primary" />
                ) : (
                  <ChevronDown className="w-6 h-6 text-primary" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Expandable Form Content */}
        <div
          id="book-demo-form"
          role="region"
          aria-live="polite"
          className="overflow-hidden transition-all duration-400 ease-out"
          style={{
            maxHeight: isExpanded ? `${contentHeight}px` : "0px",
            opacity: isExpanded ? 1 : 0,
            transform: isExpanded ? "translateY(0)" : "translateY(-20px)",
          }}
        >
          <div ref={contentRef} className="pt-8">
            <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-elegant-lg">
              <div className="grid lg:grid-cols-5 gap-12">
                {/* Benefits Column */}
                <div className="lg:col-span-2">
                  <h3 className="font-serif text-xl font-bold mb-6">Why Book a Demo?</h3>
                  <div className="space-y-4">
                    {benefits.map((benefit, index) => (
                      <div
                        key={benefit}
                        className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 transition-all duration-300"
                        style={{
                          opacity: isExpanded ? 1 : 0,
                          transform: isExpanded ? "translateX(0)" : "translateX(-20px)",
                          transitionDelay: `${index * 100}ms`,
                        }}
                      >
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                        <span className="text-sm font-medium">{benefit}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-sky-light to-teal-light">
                    <p className="text-sm text-muted-foreground mb-2">Trusted by</p>
                    <p className="font-serif text-2xl font-bold gradient-text">500+ Enterprise Clients</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Join industry leaders who have transformed their operations with Infozyme.
                    </p>
                  </div>
                </div>

                {/* Form Column */}
                <div className="lg:col-span-3">
                  <h3 className="font-serif text-xl font-bold mb-2">Schedule Your Demo</h3>
                  <p className="text-muted-foreground mb-6">
                    Fill out the form and we'll contact you to set up your personalized demo.
                  </p>
                  
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="demo-name" className="block text-sm font-medium mb-2">Full Name *</label>
                        <Input
                          id="demo-name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          className="h-12 rounded-xl"
                        />
                      </div>
                      <div>
                        <label htmlFor="demo-email" className="block text-sm font-medium mb-2">Work Email *</label>
                        <Input
                          id="demo-email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          required
                          className="h-12 rounded-xl"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="demo-company" className="block text-sm font-medium mb-2">Company *</label>
                        <Input
                          id="demo-company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Your Company"
                          required
                          className="h-12 rounded-xl"
                        />
                      </div>
                      <div>
                        <label htmlFor="demo-phone" className="block text-sm font-medium mb-2">Phone Number</label>
                        <Input
                          id="demo-phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className="h-12 rounded-xl"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="demo-date" className="block text-sm font-medium mb-2">Preferred Demo Date</label>
                      <Input
                        id="demo-date"
                        name="preferredDate"
                        type="date"
                        value={formData.preferredDate}
                        onChange={handleChange}
                        className="h-12 rounded-xl"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="demo-message" className="block text-sm font-medium mb-2">What are you looking to achieve?</label>
                      <Textarea
                        id="demo-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell us about your goals and challenges..."
                        rows={4}
                        className="rounded-xl resize-none"
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      variant="gradient" 
                      size="lg" 
                      className="w-full"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Request Demo
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </Button>
                    
                    <p className="text-xs text-muted-foreground text-center">
                      By submitting, you agree to our privacy policy. We'll never share your information.
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

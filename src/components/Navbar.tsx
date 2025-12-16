import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

interface NavLink {
  name: string;
  path: string;
  scrollTo?: string;
}

const navLinks: NavLink[] = [
  { name: "Home", path: "/" },
  { name: "Products", path: "/", scrollTo: "products" },
  { name: "Services", path: "/", scrollTo: "services" },
  { name: "Health Sector", path: "/", scrollTo: "health-sector" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (link: NavLink) => {
    setIsOpen(false);

    if (link.scrollTo) {
      if (location.pathname === "/") {
        const element = document.getElementById(link.scrollTo);
        element?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate("/");
        setTimeout(() => {
          const element = document.getElementById(link.scrollTo!);
          element?.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    }
  };

  const isActive = (link: NavLink) => {
    if (link.scrollTo) {
      return location.pathname === "/" && location.hash === `#${link.scrollTo}`;
    }
    return location.pathname === link.path;
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">

          {/* LOGO (INCREASED SIZE) */}
          <Link to="/" className="flex items-center gap-4">
            <img
              src="/infoxeme.png"
              alt="Infozyme Logo"
              className="h-16 w-auto object-contain"
            />
            <span className="text-3xl font-serif font-bold gradient-text">
              Infoxeme
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) =>
              link.scrollTo ? (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link)}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive(link)
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.name}
                </button>
              ) : (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`text-sm font-medium transition-colors duration-200 ${
                    isActive(link)
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              )
            )}
          </div>

          {/* DESKTOP CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              variant="outline"
              onClick={() =>
                handleNavClick({
                  name: "Book a Demo",
                  path: "/",
                  scrollTo: "book-demo",
                })
              }
            >
              Book a Demo
            </Button>

            <Button variant="gradient" asChild>
              <a
                href="#products"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick({
                    name: "Products",
                    path: "/",
                    scrollTo: "products",
                  });
                }}
              >
                Explore Solutions
              </a>
            </Button>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) =>
                link.scrollTo ? (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium text-left ${
                      isActive(link)
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-muted"
                    }`}
                  >
                    {link.name}
                  </button>
                ) : (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-medium ${
                      isActive(link)
                        ? "bg-primary/10 text-primary"
                        : "hover:bg-muted"
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              )}

              <div className="flex flex-col gap-2 mt-4 px-4">
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={() =>
                    handleNavClick({
                      name: "Book a Demo",
                      path: "/",
                      scrollTo: "book-demo",
                    })
                  }
                >
                  Book a Demo
                </Button>

                <Button variant="gradient" asChild className="w-full">
                  <a
                    href="#products"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick({
                        name: "Products",
                        path: "/",
                        scrollTo: "products",
                      });
                    }}
                  >
                    Explore Solutions
                  </a>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

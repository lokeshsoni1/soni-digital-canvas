import { useState, useEffect } from "react";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { Menu, X, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavLink {
  name: string;
  href: string;
}

const navLinks: NavLink[] = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Leadership", href: "#leadership" },
  { name: "Certifications", href: "#certifications" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" }
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Handle scroll event for navbar styling and active section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Determine active section
      const sections = document.querySelectorAll("section[id]");
      const scrollPosition = window.scrollY + 120;

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const sectionHeight = (section as HTMLElement).offsetHeight;
        const sectionId = section.getAttribute("id") || "";

        if (
          scrollPosition >= sectionTop &&
          scrollPosition < sectionTop + sectionHeight
        ) {
          setActiveSection(sectionId);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle smooth scrolling for nav links
  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetSection = document.querySelector(href);

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className={`fixed w-full top-0 z-40 transition-all duration-300 ${
      scrolled ? "py-3 bg-background/85 backdrop-blur-md shadow-md border-b border-border/40" : "py-5 bg-background/30 backdrop-blur-sm"
    }`}>
      <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between relative z-10">
        {/* Logo/Brand */}
        <div className="flex items-center gap-8">
          <a href="#home" className="text-xl font-bold relative z-10 group transition-all">
            <span className="theme-gradient-text text-xl md:text-2xl font-extrabold tracking-tight">
              Lokesh Soni
            </span>
            <span className="block h-0.5 w-0 group-hover:w-full transition-all duration-300 bg-gradient-to-r" style={{ backgroundImage: 'var(--gradient)' }}></span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center">
            <ul className="flex space-x-5 items-center text-sm font-medium">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`relative px-2 py-1 transition-all duration-200 hover:text-primary ${
                      activeSection === link.href.substring(1)
                        ? "text-primary font-semibold after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary"
                        : "text-foreground/80 hover:text-foreground"
                    }`}
                    onClick={(e) => handleNavLinkClick(e, link.href)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Right side controls */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeSwitcher />
          <a href="/Lokesh_Soni_Resume.pdf" download="Lokesh_Soni_Resume.pdf" target="_blank" rel="noopener noreferrer">
            <Button size="sm" variant="outline" className="gap-2 font-medium">
              <FileDown className="h-4 w-4" />
              Resume
            </Button>
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeSwitcher />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
            className="text-foreground"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-lg border-b border-border shadow-xl animate-fadeIn">
          <div className="container mx-auto px-4 py-4">
            <ul className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className={`block py-2 px-3 rounded-md transition-all ${
                      activeSection === link.href.substring(1)
                        ? "bg-primary/10 text-primary font-semibold"
                        : "text-foreground/80 hover:bg-secondary/50"
                    }`}
                    onClick={(e) => handleNavLinkClick(e, link.href)}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a href="/Lokesh_Soni_Resume.pdf" download="Lokesh_Soni_Resume.pdf" target="_blank" rel="noopener noreferrer" className="block w-full">
                  <Button size="sm" variant="default" className="w-full gap-2">
                    <FileDown className="h-4 w-4" />
                    Download Resume
                  </Button>
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}

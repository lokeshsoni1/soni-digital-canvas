import { Linkedin, Github, Mail, MapPin, Phone, ArrowUp } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t border-border py-14 relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-10 border-b border-border">
          {/* Brand & Summary */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-xl font-bold tracking-tight">
              <span className="theme-gradient-text">Lokesh Soni</span>
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              Computer Science undergraduate and aspiring Java Backend Developer focused on scalable Spring Boot architectures, RESTful services, and robust full-stack software.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://github.com/lokeshson1"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-border/70 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-secondary/40 transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/lokeshsoni001/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl border border-border/70 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-secondary/40 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="mailto:mrlokeshsoni001@gmail.com"
                className="p-2.5 rounded-xl border border-border/70 text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-secondary/40 transition-colors"
                aria-label="Email Lokesh"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-foreground">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About</a></li>
              <li><a href="#skills" className="text-muted-foreground hover:text-primary transition-colors">Skills</a></li>
              <li><a href="#projects" className="text-muted-foreground hover:text-primary transition-colors">Projects</a></li>
              <li><a href="#experience" className="text-muted-foreground hover:text-primary transition-colors">Experience</a></li>
              <li><a href="#leadership" className="text-muted-foreground hover:text-primary transition-colors">Leadership</a></li>
              <li><a href="#certifications" className="text-muted-foreground hover:text-primary transition-colors">Certifications</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-wider font-semibold text-foreground">Contact</h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                <a href="mailto:mrlokeshsoni001@gmail.com" className="hover:text-primary transition-colors">
                  mrlokeshsoni001@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                <a href="tel:+918595598458" className="hover:text-primary transition-colors">
                  +91 8595598458
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>Gurugram, Haryana, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>Â© {currentYear} Lokesh Soni. All rights reserved.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-primary transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

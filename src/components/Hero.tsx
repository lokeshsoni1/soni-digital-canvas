import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, FileDown, Github, Linkedin, Mail, Sparkles } from "lucide-react";

export default function Hero() {
  const textRef = useRef<HTMLSpanElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);

  // Typing animation effect
  useEffect(() => {
    const roles = [
      "Java Backend Developer",
      "Full-Stack Developer",
      "Spring Boot Enthusiast",
      "Google Gemini Ambassador"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let currentText = "";
    let timeoutId: NodeJS.Timeout;

    const typeEffect = () => {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        currentText = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        currentText = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      if (textRef.current) {
        textRef.current.textContent = currentText;
      }

      let typeSpeed = isDeleting ? 40 : 80;

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 1800; // Pause at completed word
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 400; // Pause before typing next word
      }

      timeoutId = setTimeout(typeEffect, typeSpeed);
    };

    timeoutId = setTimeout(typeEffect, 600);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center pt-24 pb-16 relative overflow-hidden bg-gradient-to-br from-background via-background to-secondary/10">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-16 left-12 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-float"></div>
        <div className="absolute bottom-16 right-12 w-96 h-96 rounded-full bg-accent/10 blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-1/2 right-1/4 w-48 h-48 rounded-full bg-primary/5 blur-2xl animate-float-delay"></div>
      </div>

      <div className="container-custom grid lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Text Content */}
        <div className="lg:col-span-7 order-2 lg:order-1 animate-fadeIn">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs md:text-sm font-medium mb-6">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Google Gemini Student Ambassador 2026</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
            Hi, I'm <span className="theme-gradient-text">Lokesh Soni</span>
          </h1>

          <h2 className="text-2xl sm:text-3xl text-foreground/90 font-semibold mb-6 flex items-center flex-wrap gap-2">
            <span>Aspiring</span>
            <span className="text-primary font-bold">
              <span ref={textRef}></span>
              <span ref={cursorRef} className="inline-block w-0.5 h-6 bg-primary ml-0.5 animate-cursor"></span>
            </span>
          </h2>

          <p className="text-muted-foreground text-base sm:text-lg mb-8 max-w-2xl leading-relaxed">
            Computer Science undergraduate at Dronacharya College of Engineering with hands-on experience in Java Backend Development, Spring Boot RESTful APIs, and full-stack web applications. Passionate about scalable backend systems, clean architecture, and student technology communities.
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <Button
              size="lg"
              className="group gap-2 shadow-md hover:shadow-lg transition-all"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>

            <a href="/Lokesh_Soni_Resume.pdf" download="Lokesh_Soni_Resume.pdf" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="gap-2 font-medium">
                <FileDown className="h-4 w-4" />
                Download Resume
              </Button>
            </a>
          </div>

          {/* Social links & quick stats */}
          <div className="flex items-center gap-4 pt-4 border-t border-border/60">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Connect:</span>
            <a
              href="https://github.com/lokeshson1"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/lokeshsoni001/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:mrlokeshsoni001@gmail.com"
              className="p-2 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
              aria-label="Email Lokesh"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Profile Image & Highlights */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center items-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-accent/30 rounded-3xl blur-2xl opacity-40 animate-pulse-slow"></div>

            <div className="relative rounded-3xl p-2 bg-gradient-to-tr from-primary/20 via-transparent to-accent/20 border border-primary/20 shadow-2xl">
              <img
                src="/lovable-uploads/a395a337-3f55-42f3-ad98-01a256858634.png"
                alt="Lokesh Soni"
                className="w-64 sm:w-72 md:w-80 h-72 sm:h-80 md:h-96 object-cover rounded-2xl shadow-xl relative z-10"
              />
            </div>

            {/* Floating highlight badge */}
            <div className="absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-5 bg-card/95 backdrop-blur-md border border-border rounded-xl p-3 shadow-lg z-20 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                â˜•
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">Backend & Core Java</p>
                <p className="text-[11px] text-muted-foreground">Spring Boot â€¢ REST APIs</p>
              </div>
            </div>

            <div className="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 bg-card/95 backdrop-blur-md border border-border rounded-xl p-3 shadow-lg z-20 flex items-center gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                400+
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">GitHub Contributions</p>
                <p className="text-[11px] text-muted-foreground">Active Development</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center">
        <a href="#about" aria-label="Scroll to about section" className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors">
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/40 flex items-start justify-center p-1">
            <div className="w-1 h-2.5 bg-primary rounded-full animate-bounce"></div>
          </div>
          <span className="text-[11px] mt-1.5 uppercase tracking-wider font-medium">Scroll</span>
        </a>
      </div>
    </section>
  );
}

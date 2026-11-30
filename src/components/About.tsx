import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { GraduationCap, MapPin, Award, Terminal, Code2, Server, Users, FileDown } from "lucide-react";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const elementsRef = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("active");
            }, index * 150);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    const currentElements = elementsRef.current;
    currentElements.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      currentElements.forEach((el) => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const highlights = [
    {
      icon: <GraduationCap className="h-5 w-5 text-primary" />,
      title: "B.Tech CSE Undergraduate",
      desc: "Dronacharya College of Engineering (Gurugram University) â€¢ GPA: 8.57 / 10.0"
    },
    {
      icon: <Server className="h-5 w-5 text-primary" />,
      title: "Java Backend Focus",
      desc: "Developing scalable REST APIs with Spring Boot, Spring Data JPA, JWT & relational databases"
    },
    {
      icon: <Users className="h-5 w-5 text-primary" />,
      title: "Community Leader & Founder",
      desc: "Founder of Gemini Innovators (260+ members) & Google Gemini Student Ambassador 2026"
    },
    {
      icon: <Award className="h-5 w-5 text-primary" />,
      title: "NPTEL Certified (Gold)",
      desc: "Programming in Java (NPTEL Gold Elite Certification)"
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-24 relative overflow-hidden bg-secondary/5">
      {/* Background elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-60 h-60 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Background & Introduction</p>
          <h2
            ref={el => elementsRef.current[0] = el}
            className="text-3xl md:text-4xl font-bold tracking-tight reveal"
          >
            About Me
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Profile Image & Quick Facts */}
          <div
            ref={el => elementsRef.current[1] = el}
            className="lg:col-span-5 reveal"
          >
            <div className="relative max-w-md mx-auto">
              <div className="absolute -inset-3 bg-gradient-to-tr from-primary/20 via-accent/20 to-primary/10 blur-xl rounded-2xl"></div>

              <div className="relative rounded-2xl overflow-hidden border border-border shadow-xl bg-card">
                <img
                  src="/lovable-uploads/37488469-dee4-40a6-b509-9ba432fbe7d0.png"
                  alt="Lokesh Soni"
                  className="w-full h-auto object-cover"
                />
                <div className="p-5 border-t border-border bg-card/90 backdrop-blur-sm space-y-2">
                  <div className="flex items-center gap-2 text-sm text-foreground font-medium">
                    <GraduationCap className="h-4 w-4 text-primary shrink-0" />
                    <span>B.Tech in CSE (2024 - 2028)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 text-primary shrink-0" />
                    <span>Gurugram, Haryana, India</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio text & cards */}
          <div className="lg:col-span-7 space-y-6">
            <div
              ref={el => elementsRef.current[2] = el}
              className="space-y-4 reveal"
            >
              <h3 className="text-2xl font-bold">
                Passionate about <span className="theme-gradient-text">Engineered Backend Systems</span> & Purpose-Driven Software
              </h3>

              <p className="text-muted-foreground leading-relaxed">
                I am a Computer Science undergraduate at Dronacharya College of Engineering (affiliated with Gurugram University) with a strong foundation in Data Structures & Algorithms, Object-Oriented Programming, and Java Backend Architecture.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                My primary technical focus is crafting resilient, performant backend services using Java and Spring Boot. During my internship at TechDeka, I designed RESTful APIs, implemented JWT authentication, and built data persistence layers for URL shortening and analytics systems. Beyond code, I actively empower students through AI literacy workshops and campus leadership initiatives.
              </p>
            </div>

            {/* Highlights Grid */}
            <div
              ref={el => elementsRef.current[3] = el}
              className="grid sm:grid-cols-2 gap-4 pt-2 reveal"
            >
              {highlights.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl border border-border/80 bg-card hover:border-primary/40 transition-all shadow-sm hover:shadow-md">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-sm text-foreground">{item.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1 leading-normal">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              ref={el => elementsRef.current[4] = el}
              className="pt-2 flex flex-wrap gap-4 reveal"
            >
              <a href="/Lokesh_Soni_Resume.pdf" download="Lokesh_Soni_Resume.pdf" target="_blank" rel="noopener noreferrer">
                <Button className="gap-2 shadow-sm">
                  <FileDown className="h-4 w-4" />
                  Download Complete CV
                </Button>
              </a>
              <Button variant="outline" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
                Explore Featured Projects
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

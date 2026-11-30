import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github, Server, Globe, CheckCircle2, ArrowRight } from "lucide-react";

interface Project {
  id: number;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  features: string[];
  tags: string[];
  demo: string;
  github?: string;
  badge: string;
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "Lynkr",
      subtitle: "URL Shortening & Link Analytics Platform",
      badge: "Full-Stack â€¢ Spring Boot",
      problem: "Traditional long URLs clutter communications and lack granular, real-time engagement insights.",
      solution: "Engineered an enterprise URL management system delivering custom aliases, instant redirects, and visitor analytics backed by secure REST APIs.",
      features: [
        "Spring Boot RESTful APIs with Spring Data JPA & H2 persistence",
        "JWT token authentication and BCrypt password encryption",
        "Custom slug aliases, URL expiration management & redirect engines",
        "Click analytics tracking with interactive React & TypeScript interface"
      ],
      tags: ["Java", "Spring Boot", "REST APIs", "React", "TypeScript", "Spring Data JPA", "JWT", "H2 Database"],
      demo: "https://lynkr-a.vercel.app/",
      github: "https://github.com/lokeshson1"
    },
    {
      id: 2,
      title: "Sudoku Solver",
      subtitle: "Interactive Algorithmic Puzzle Solver Web Application",
      badge: "Algorithmic Backend â€¢ Full-Stack",
      problem: "Complex Sudoku puzzles require non-deterministic exploration and immediate algorithmic validation without UI freezing.",
      solution: "Developed an interactive web app connected to a Spring Boot backend computing optimal solutions via recursive Backtracking with constraint propagation.",
      features: [
        "Recursive Backtracking Algorithm implemented for efficient constraint resolution",
        "Spring Boot backend exposing RESTful JSON calculation endpoints",
        "Real-time grid validation, conflict detection, and reset/solve controls",
        "Dual deployment architecture: Spring Boot API on Railway & Frontend on Vercel"
      ],
      tags: ["Java", "Spring Boot", "Backtracking", "REST APIs", "JavaScript", "HTML5", "CSS3", "Railway", "Vercel"],
      demo: "https://sudoku-frontend-sigma.vercel.app/",
      github: "https://github.com/lokeshson1"
    },
    {
      id: 3,
      title: "Lokesh Yantram",
      subtitle: "AI Computer Vision & Hand Gesture Recognition",
      badge: "Computer Vision â€¢ Machine Learning",
      problem: "Exploring touchless human-computer interaction using modern in-browser neural networks without specialized hardware.",
      solution: "An interactive application utilizing MediaPipe and TensorFlow.js that tracks user hand landmarks in real-time to control dynamic virtual devices.",
      features: [
        "Real-time skeletal landmark detection and finger movement gesture tracking",
        "Client-side TensorFlow.js and MediaPipe pipeline for low latency",
        "Interactive virtual bulb actuation responding to finger state triggers"
      ],
      tags: ["TensorFlow.js", "MediaPipe", "JavaScript", "Computer Vision", "AI"],
      demo: "https://lokesh-hand-tracker.vercel.app/",
      github: "https://github.com/lokeshson1"
    }
  ];

  return (
    <section ref={sectionRef} id="projects" className="py-24 relative overflow-hidden bg-secondary/5">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Featured Work</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Projects & Case Studies
          </h2>
          <p className="text-muted-foreground text-sm mt-3">
            Real, functional applications built with modern backend architectures, algorithms, and frontend engineering.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-card border border-border rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-primary/40 transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="secondary" className="font-medium text-xs bg-primary/10 text-primary border-none">
                    {project.badge}
                  </Badge>
                  <span className="text-xs text-muted-foreground font-mono">0{project.id}</span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-foreground mb-1">
                  {project.title}
                </h3>
                <p className="text-sm font-medium text-primary mb-4">
                  {project.subtitle}
                </p>

                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {project.solution}
                </p>

                {/* Key Features */}
                <div className="space-y-2 mb-6 bg-secondary/20 p-4 rounded-xl border border-border/50">
                  <p className="text-xs font-semibold text-foreground uppercase tracking-wider">Key Highlights:</p>
                  <ul className="space-y-1.5 text-xs text-muted-foreground">
                    {project.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technology Tags */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 text-[11px] rounded-md bg-secondary/50 text-foreground/80 border border-border/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1"
                >
                  <Button size="sm" className="w-full gap-2 shadow-sm font-medium">
                    <Globe className="h-4 w-4" />
                    Live Demo
                  </Button>
                </a>

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1"
                  >
                    <Button size="sm" variant="outline" className="w-full gap-2 font-medium">
                      <Github className="h-4 w-4" />
                      Source Code
                    </Button>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

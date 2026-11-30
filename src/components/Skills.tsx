import { useState, useRef } from "react";
import {
  Code2, Database, GitBranch, Layers,
  Terminal, ShieldCheck, Cpu, Layout, Server, Boxes
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface SkillCategory {
  title: string;
  description: string;
  icon: React.ReactNode;
  skills: {
    name: string;
    description: string;
  }[];
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);

  const categories: SkillCategory[] = [
    {
      title: "Backend Development",
      description: "Enterprise backend engineering, microservices, and secure RESTful APIs",
      icon: <Server className="h-5 w-5 text-primary" />,
      skills: [
        { name: "Java", description: "Core Java, OOP, Collections Framework, Multithreading" },
        { name: "Spring Boot", description: "Enterprise REST APIs, Spring MVC, Component Lifecycle" },
        { name: "REST APIs", description: "RESTful JSON endpoints, API design, validation, error handling" },
        { name: "Spring Data JPA", description: "ORM, entity relationships, custom JPQL queries, Hibernate" },
        { name: "H2 Database", description: "In-memory relational storage for testing & rapid development" },
        { name: "MySQL", description: "Relational schema design, normalization, indexing, SQL queries" }
      ]
    },
    {
      title: "Programming Languages",
      description: "Strong algorithmic problem-solving and structured programming",
      icon: <Code2 className="h-5 w-5 text-primary" />,
      skills: [
        { name: "Java", description: "Primary language for backend architectures and systems" },
        { name: "C++", description: "Data structures, algorithms, STL, memory concepts" },
        { name: "Python", description: "Scripting, rapid prototyping, problem solving" },
        { name: "JavaScript", description: "ES6+, asynchronous programming, event handling" },
        { name: "TypeScript", description: "Static typing, interfaces, enterprise React development" },
        { name: "SQL", description: "Structured querying, aggregations, joins, subqueries" }
      ]
    },
    {
      title: "Frontend & Web",
      description: "Interactive and responsive user interfaces",
      icon: <Layout className="h-5 w-5 text-primary" />,
      skills: [
        { name: "React", description: "Component state, hooks, lifecycle, component composition" },
        { name: "TypeScript", description: "Typed frontend architectures with clean contracts" },
        { name: "HTML5", description: "Semantic markup, accessibility, modern HTML standards" },
        { name: "CSS3", description: "Flexbox, CSS Grid, animations, responsive design" },
        { name: "Tailwind CSS", description: "Utility-first styling, design systems, dark/light themes" }
      ]
    },
    {
      title: "Tools, Security & Deployment",
      description: "Cloud platforms, security implementations, and version control",
      icon: <Boxes className="h-5 w-5 text-primary" />,
      skills: [
        { name: "Git & GitHub", description: "Branching strategies, collaborative workflows, commit hygiene" },
        { name: "Maven", description: "Build automation, dependency resolution, lifecycle plugins" },
        { name: "Postman", description: "API testing, automated request collections, environment variables" },
        { name: "JWT & BCrypt", description: "Token-based authentication, salted password hashing" },
        { name: "Vercel & Render", description: "Frontend and full-stack cloud application hosting" },
        { name: "Railway", description: "Backend container & database cloud deployment" }
      ]
    },
    {
      title: "Core CS Principles",
      description: "Foundational software engineering concepts",
      icon: <Cpu className="h-5 w-5 text-primary" />,
      skills: [
        { name: "Data Structures & Algorithms", description: "Arrays, Linked Lists, Trees, Graphs, Sorting, Searching, Backtracking" },
        { name: "Object-Oriented Programming (OOP)", description: "Encapsulation, Inheritance, Polymorphism, Abstraction, SOLID" },
        { name: "Software Engineering", description: "Clean code practices, layered architecture, modularity, maintainability" }
      ]
    }
  ];

  return (
    <section ref={sectionRef} id="skills" className="py-24 relative overflow-hidden bg-background">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Technical Competencies</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Skills & Technologies
          </h2>
          <p className="text-muted-foreground text-sm mt-3">
            Verified expertise from coursework, real-world internships, and software development projects.
          </p>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(idx)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
                activeCategory === idx
                  ? "bg-primary text-primary-foreground border-primary shadow-md"
                  : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {cat.icon}
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Active Category Skills Display */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3 pb-6 mb-6 border-b border-border">
              <div className="p-2.5 rounded-xl bg-primary/10">
                {categories[activeCategory].icon}
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">{categories[activeCategory].title}</h3>
                <p className="text-sm text-muted-foreground">{categories[activeCategory].description}</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {categories[activeCategory].skills.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="p-4 rounded-xl border border-border/70 bg-background/50 hover:bg-secondary/40 hover:border-primary/30 transition-all"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-semibold text-sm text-foreground">{skill.name}</span>
                    <Badge variant="outline" className="text-[10px] font-normal border-primary/20 text-primary">
                      Verified
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{skill.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

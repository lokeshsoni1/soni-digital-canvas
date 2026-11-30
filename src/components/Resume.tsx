import { useRef } from "react";
import { School, Briefcase, FileDown, Calendar, Award, ExternalLink, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Resume() {
  const sectionRef = useRef<HTMLElement>(null);

  const education = [
    {
      degree: "Bachelor of Technology â€” Computer Science and Engineering",
      institution: "Dronacharya College of Engineering (Gurugram University)",
      period: "2024 â€“ 2028",
      score: "GPA: 8.57 / 10.0",
      details: "Rigorous undergraduate curriculum with focus on Data Structures & Algorithms, Object-Oriented Programming, Database Management, and Java Backend Architecture."
    },
    {
      degree: "Class XII (Senior Secondary) â€” CBSE Board",
      institution: "Shiksha Bharti Public School, Gurugram",
      period: "2024",
      score: "Percentage: 90.0%",
      details: "Completed Science and Mathematics stream with high academic standing."
    },
    {
      degree: "Class X (Secondary) â€” CBSE Board",
      institution: "Shiksha Bharti Public School, Gurugram",
      period: "2022",
      score: "Percentage: 92.4%",
      details: "Foundational education in sciences, mathematics, and computers."
    }
  ];

  const experience = [
    {
      role: "Google Gemini Student Ambassador",
      organization: "Communique Marketing Solutions",
      period: "May 2026 â€“ Present",
      location: "Gurugram, India",
      bullets: [
        "Organized AI workshops, community events, and technical learning initiatives through Gemini Innovators.",
        "Managed event planning, participant engagement, certifications, and community operations."
      ]
    },
    {
      role: "Full Stack Developer Intern",
      organization: "TechDeka",
      period: "June 2026 â€“ July 2026",
      location: "Hybrid (Gurugram)",
      bullets: [
        "Developed Java Spring Boot REST APIs for Lynkr's URL shortening, link management, redirects, and analytics.",
        "Implemented data persistence and authentication using Spring Data JPA, H2, JWT, and BCrypt; integrated the React/TypeScript frontend."
      ]
    }
  ];

  return (
    <section ref={sectionRef} id="resume" className="py-24 relative overflow-hidden bg-secondary/5">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Curriculum Vitae</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Academic & Experience Timeline
          </h2>
          <p className="text-muted-foreground text-sm mt-3">
            Structured chronology of formal education and professional engagements.
          </p>

          <div className="mt-6 flex justify-center">
            <a href="/Lokesh_Soni_Resume.pdf" download="Lokesh_Soni_Resume.pdf" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="gap-2 shadow-md hover:shadow-lg">
                <FileDown className="h-5 w-5" />
                Download Complete Resume (PDF)
              </Button>
            </a>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {/* Education Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <School className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Education</h3>
                <p className="text-xs text-muted-foreground">Formal academic milestones</p>
              </div>
            </div>

            <div className="space-y-6">
              {education.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-card border border-border rounded-xl p-5 shadow-sm hover:border-primary/40 transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-primary">{item.period}</span>
                    <Badge variant="outline" className="text-[11px] font-semibold border-primary/30 text-foreground">
                      {item.score}
                    </Badge>
                  </div>
                  <h4 className="font-bold text-base text-foreground mb-1">{item.degree}</h4>
                  <p className="text-xs font-medium text-muted-foreground mb-2">{item.institution}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Column */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                <Briefcase className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">Work Experience</h3>
                <p className="text-xs text-muted-foreground">Industry roles and ambassadorships</p>
              </div>
            </div>

            <div className="space-y-6">
              {experience.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-card border border-border rounded-xl p-5 shadow-sm hover:border-primary/40 transition-all"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-semibold text-primary">{item.period}</span>
                    <span className="text-[11px] text-muted-foreground">{item.location}</span>
                  </div>
                  <h4 className="font-bold text-base text-foreground mb-1">{item.role}</h4>
                  <p className="text-xs font-semibold text-primary mb-3">{item.organization}</p>

                  <ul className="space-y-2">
                    {item.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="text-xs text-muted-foreground flex items-start gap-2">
                        <span className="text-primary mt-1">â€¢</span>
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

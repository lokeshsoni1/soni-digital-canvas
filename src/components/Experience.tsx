import { useRef } from "react";
import { Briefcase, Calendar, MapPin, CheckCircle2, Building, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ExperienceItem {
  role: string;
  organization: string;
  type: string;
  period: string;
  location: string;
  description: string[];
  technologies: string[];
  referenceLink?: string;
  referenceLabel?: string;
}

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  const experiences: ExperienceItem[] = [
    {
      role: "Google Gemini Student Ambassador",
      organization: "Communique Marketing Solutions",
      type: "On-site / Campus Ambassador",
      period: "May 2026 â€“ Present",
      location: "Gurugram, India",
      description: [
        "Selected as Google Gemini Student Ambassador (GSA 2026) to drive campus-wide AI initiatives and developer engagement.",
        "Organized AI workshops, community events, and technical learning initiatives through the Gemini Innovators community.",
        "Managed end-to-end event planning, participant engagement, technical certifications, and community operations.",
        "Facilitated hands-on sessions on Gemini API, AI tools, and developer productivity for university peers."
      ],
      technologies: ["Google Gemini AI", "Community Leadership", "Technical Workshops", "Developer Relations", "Public Speaking"],
      referenceLink: "https://www.linkedin.com/posts/lokeshsoni001_googlestudentambassador-gsa2026-teamgemini-activity-7488997925092519936-Essv/",
      referenceLabel: "View Ambassador Announcement"
    },
    {
      role: "Full Stack Developer Intern",
      organization: "TechDeka",
      type: "Hybrid Internship",
      period: "June 2026 â€“ July 2026",
      location: "Gurugram, India",
      description: [
        "Developed robust Java Spring Boot RESTful APIs for Lynkr's URL shortening, link management, redirects, and click analytics.",
        "Implemented secure user authentication and access controls utilizing Spring Security, JWT (JSON Web Tokens), and BCrypt password encryption.",
        "Designed and maintained the data persistence layer using Spring Data JPA, Hibernate ORM, and H2 in-memory relational database.",
        "Collaborated on seamless integration between backend endpoints and the React / TypeScript frontend interface."
      ],
      technologies: ["Java", "Spring Boot", "REST APIs", "Spring Data JPA", "H2 Database", "JWT", "BCrypt", "React", "TypeScript"],
      referenceLink: "https://www.linkedin.com/posts/lokeshsoni001_internship-fullstackdevelopment-webdevelopment-share-7487209943620571136-HyBb/",
      referenceLabel: "View TechDeka Experience Post"
    }
  ];

  return (
    <section ref={sectionRef} id="experience" className="py-24 relative overflow-hidden bg-background">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Work & Roles</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Professional Experience
          </h2>
          <p className="text-muted-foreground text-sm mt-3">
            Industry internship and official ambassador positions supported by verified credentials.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm hover:border-primary/40 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 mb-4 border-b border-border">
                <div>
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                    <Badge variant="secondary" className="text-xs font-normal bg-primary/10 text-primary border-none">
                      {exp.type}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-primary font-medium text-sm">
                    <Building className="h-4 w-4" />
                    <span>{exp.organization}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5 font-medium">
                    <Calendar className="h-3.5 w-3.5 text-primary" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="space-y-2.5 mb-6">
                {exp.description.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{point}</span>
                  </div>
                ))}
              </div>

              {/* Technologies & Reference */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-border">
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-0.5 text-xs rounded-md bg-secondary/50 text-foreground/80 border border-border/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {exp.referenceLink && (
                  <a
                    href={exp.referenceLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline shrink-0"
                  >
                    <span>{exp.referenceLabel || "View Verification"}</span>
                    <ExternalLink className="h-3.5 w-3.5" />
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

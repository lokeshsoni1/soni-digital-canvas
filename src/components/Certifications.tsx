import { useRef } from "react";
import { Award, CheckCircle2, ExternalLink, Calendar, BookOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface CertificationItem {
  title: string;
  issuer: string;
  category: string;
  badge: string;
  period: string;
  details: string;
  link: string;
  linkLabel: string;
}

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);

  const certifications: CertificationItem[] = [
    {
      title: "Programming in Java (Gold Elite)",
      issuer: "NPTEL (Ministry of Education, Govt. of India / IITs)",
      category: "Computer Science & Programming",
      badge: "Gold Medalist",
      period: "2026",
      details: "Comprehensive academic and practical certification covering Core Java, Object-Oriented Principles, Multithreading, Exception Handling, Collections Framework, and Applet/AWT architectures with Elite+Gold distinction.",
      link: "https://www.linkedin.com/feed/highlightedUpdateUrn=urn%3Ali%3Aactivity%3A7487209946690842624&highlightedUpdateType=SOCIAL_SHARE&utm_source=social_share_send&utm_medium=member_desktop_web&rcm=ACoAAF164iABBJt3z2YXTFqSzjhVNz2lCnPE8F4&origin=SOCIAL_SHARE",
      linkLabel: "View NPTEL Verification Post"
    },
    {
      title: "Full Stack Developer Internship Certificate",
      issuer: "TechDeka",
      category: "Software Engineering & Backend",
      badge: "Internship Completed",
      period: "June 2026 â€“ July 2026",
      details: "Formal internship certificate recognizing contribution to full-stack engineering, Java Spring Boot RESTful API design, Lynkr platform development, JWT security implementation, and frontend integration.",
      link: "https://www.linkedin.com/posts/lokeshsoni001_internship-fullstackdevelopment-webdevelopment-share-7487209943620571136-HyBb/",
      linkLabel: "View TechDeka Credential Post"
    }
  ];

  return (
    <section ref={sectionRef} id="certifications" className="py-24 relative overflow-hidden bg-background">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Verified Credentials</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Certifications & Accreditations
          </h2>
          <p className="text-muted-foreground text-sm mt-3">
            Official technical credentials validating core competencies in Java systems engineering.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm hover:border-primary/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="secondary" className="bg-primary/10 text-primary text-xs font-semibold border-none">
                    {cert.badge}
                  </Badge>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{cert.period}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-1">
                  {cert.title}
                </h3>
                <p className="text-sm font-semibold text-primary mb-3">
                  {cert.issuer}
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                  {cert.details}
                </p>
              </div>

              <div className="pt-4 border-t border-border">
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
                >
                  <span>{cert.linkLabel}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

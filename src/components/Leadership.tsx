import { useRef } from "react";
import { Users, Award, Rocket, Compass, ExternalLink, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface LeadershipRole {
  role: string;
  organization: string;
  category: string;
  description: string;
  stats?: string;
  link?: string;
}

interface AchievementItem {
  title: string;
  highlight: string;
  details: string;
  link?: string;
}

export default function Leadership() {
  const sectionRef = useRef<HTMLElement>(null);

  const roles: LeadershipRole[] = [
    {
      role: "Founder & Sole Administrator",
      organization: "Gemini Innovators Community",
      category: "Community Building",
      stats: "260+ Student Members",
      description: "Founded and independently manage an active student community focused on AI literacy, Google developer tools, peer learning, and collaborative project development.",
      link: "https://www.linkedin.com/posts/lokeshsoni001_googlestudentambassador-gsa2026-teamgemini-activity-7488997925092519936-Essv/"
    },
    {
      role: "State Lead & Campus Lead",
      organization: "Open Source Connect India (OSCI'26)",
      category: "Open Source Ecosystem",
      description: "Driving open-source awareness, student participation in community repositories, and technical sessions across Haryana colleges and campus developers."
    },
    {
      role: "Student Ambassador",
      organization: "National Students' Space Challenge (NSSC'26), IIT Kharagpur",
      category: "National Outreach",
      description: "Representing IIT Kharagpur's flagship space technology championship, coordinating collegiate participation and technical competition engagement."
    },
    {
      role: "Campus Champion",
      organization: "Unstop",
      category: "Student Engagement",
      description: "Fostering competitive programming, hackathons, and national opportunity participation among university students."
    }
  ];

  const achievements: AchievementItem[] = [
    {
      title: "AIR 400 â€” Google Gemini Student Ambassador Selection",
      highlight: "All India Rank 400 (GSA 2026)",
      details: "Earned national selection among thousands of student applicants across India for Google Gemini Ambassador program representation.",
      link: "https://www.linkedin.com/posts/lokeshsoni001_googlestudentambassador-gsa2026-teamgemini-activity-7488997925092519936-Essv/"
    },
    {
      title: "400+ GitHub Contributions in Last 12 Months",
      highlight: "Consistent Code Activity",
      details: "Demonstrated disciplined daily development cadence across backend microservices, full-stack projects, and algorithmic problem-solving repositories.",
      link: "https://github.com/lokeshson1"
    }
  ];

  return (
    <section ref={sectionRef} id="leadership" className="py-24 relative overflow-hidden bg-secondary/5">
      {/* Background ambient lighting */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">Impact & Engagement</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Leadership & Key Achievements
          </h2>
          <p className="text-muted-foreground text-sm mt-3">
            Fostering technical ecosystems, community operations, and national-level recognitions.
          </p>
        </div>

        {/* Major Achievements Cards */}
        <div className="max-w-5xl mx-auto mb-16">
          <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
            <Trophy className="h-5 w-5 text-primary" />
            <span>Honors & Key Milestones</span>
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((item, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:border-primary/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Badge variant="secondary" className="bg-primary/10 text-primary text-xs font-medium border-none">
                      {item.highlight}
                    </Badge>
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-2">{item.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{item.details}</p>
                </div>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline pt-3 border-t border-border"
                  >
                    <span>View Official Reference</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Leadership Grid */}
        <div className="max-w-5xl mx-auto">
          <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
            <Users className="h-5 w-5 text-primary" />
            <span>Leadership & Community Roles</span>
          </h3>

          <div className="grid sm:grid-cols-2 gap-6">
            {roles.map((role, idx) => (
              <div
                key={idx}
                className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:border-primary/40 transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs uppercase tracking-wider text-primary font-semibold">
                    {role.category}
                  </span>
                  {role.stats && (
                    <Badge variant="outline" className="text-[11px] font-medium border-primary/30 text-foreground">
                      {role.stats}
                    </Badge>
                  )}
                </div>

                <h4 className="text-lg font-bold text-foreground mb-1">{role.role}</h4>
                <p className="text-sm font-medium text-muted-foreground mb-3">{role.organization}</p>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">{role.description}</p>

                {role.link && (
                  <a
                    href={role.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                  >
                    <span>Community Reference</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

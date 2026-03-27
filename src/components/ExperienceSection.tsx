"use client";

import AnimatedSection from "./AnimatedSection";

interface TimelineRole {
  title: string;
  period: string;
  description: string;
  tags?: string[];
}

interface TimelineEntry {
  company: string;
  location: string;
  totalPeriod: string;
  type: "major" | "standard" | "compact";
  roles: TimelineRole[];
}

const timeline: TimelineEntry[] = [
  {
    company: "SINGULIER",
    location: "Paris, France",
    totalPeriod: "2021 — 2025",
    type: "major",
    roles: [
      {
        title: "Engagement Manager — Digital Media",
        period: "2023 — 2025",
        description:
          "Strategic advisory for PE firms & C-Level stakeholders. Led digital transformation and marketing performance projects across retail, fintech, and e-commerce. Designed media & data maturity frameworks used by investors for decision-making. Developed cross-channel strategies maximizing ROI across paid, owned, and earned media.",
        tags: ["PE Advisory", "Due Diligence", "Media Strategy", "Team Leadership"],
      },
      {
        title: "Senior Digital Media Consultant",
        period: "2021 — 2022",
        description:
          "Delivered large-scale digital transformation projects for PE-backed companies. Covered communications strategy, media mix definition, media governance, audience strategy, and SEO/paid search/paid social auditing & roadmapping.",
        tags: ["Digital Transformation", "Cross-Channel", "Auditing"],
      },
    ],
  },
  {
    company: "FREELANCE",
    location: "Remote",
    totalPeriod: "2020 — 2021",
    type: "standard",
    roles: [
      {
        title: "Digital Marketing Consultant",
        period: "2020 — 2021",
        description:
          "Independent consulting: Google Ads & Facebook Ads management, GA4/GTM implementation, paid search/social optimization, and lead acquisition strategy for multiple clients.",
        tags: ["Google Ads", "Meta Ads", "Analytics", "Lead Gen"],
      },
    ],
  },
  {
    company: "AUTOTRADER.CA",
    location: "Montréal, Canada",
    totalPeriod: "2019 — 2020",
    type: "standard",
    roles: [
      {
        title: "Account Director — TRFFK.ca",
        period: "2019 — 2020",
        description:
          "Led digital strategy and performance for 100+ accounts with $100K+ monthly managed budget. Developed sales proposals and managed key account performance with a dedicated team.",
        tags: ["Account Management", "$100K+ Budget", "100+ Accounts"],
      },
    ],
  },
  {
    company: "LABELIUM",
    location: "Montréal, Canada",
    totalPeriod: "2015 — 2018",
    type: "major",
    roles: [
      {
        title: "Head of Operations",
        period: "2017 — 2018",
        description:
          "Oversaw daily operations and multiple teams. Designed business strategies and reporting, managed international knowledge sharing, developed new products for the Canadian market, and led expansion activities including recruitment and partner acquisition.",
        tags: ["Operations", "P&L", "International", "Product Dev"],
      },
      {
        title: "Account Director",
        period: "2015 — 2017",
        description:
          "Led account strategy as trusted expert across Search, Social & Automation. Mentored team members on strategy and execution. Analyzed campaign data to deliver actionable insights.",
        tags: ["Paid Media", "Team Mentoring", "Strategy"],
      },
    ],
  },
  {
    company: "EARLY CAREER",
    location: "Paris & Montréal",
    totalPeriod: "2012 — 2015",
    type: "compact",
    roles: [
      {
        title: "Business Development & Marketing",
        period: "2012 — 2015",
        description:
          "Built foundations across business development (Serenisys), marketing & communications (Zayo France), and startup operations. Progressively moved from execution to strategy.",
        tags: ["Business Dev", "Marketing", "Startups"],
      },
    ],
  },
];

const education = [
  {
    school: "LE WAGON",
    degree: "Full-Stack Web Developer",
    year: "2020",
  },
  {
    school: "IPAG BUSINESS SCHOOL",
    degree: "Master — Stratégie Commerciale & Développement d'Affaires",
    year: "2009 — 2014",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 md:py-24 relative">
      <div className="absolute inset-0 grid-dot-bg pointer-events-none" />

      <div className="relative z-10 max-w-[1100px] mx-auto px-8 md:px-12">
        {/* Section Header */}
        <AnimatedSection>
          <div className="mb-16">
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-primary font-bold tracking-[0.3em] uppercase mb-4">
              // EXPERIENCE_TIMELINE
            </p>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-4 uppercase">
              10 Years of
              <br />
              Digital Impact.
            </h2>
            <p className="max-w-xl text-secondary text-sm leading-relaxed mt-4">
              From SEM analyst to engagement manager — a decade navigating
              between strategy and operations in digital marketing, across Paris,
              Montréal, and Switzerland.
            </p>
          </div>
        </AnimatedSection>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[7px] md:left-[11px] top-0 bottom-0 w-[1px] bg-on-surface/10" />

          <div className="space-y-0">
            {timeline.map((entry, i) => (
              <AnimatedSection key={entry.company} delay={i * 0.08}>
                <div className="relative pl-10 md:pl-14 pb-12 group">
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-0 md:left-1 top-1 w-[15px] h-[15px] md:w-[19px] md:h-[19px] border-2 ${
                      entry.type === "major"
                        ? "bg-primary-container border-on-surface"
                        : entry.type === "compact"
                        ? "bg-surface-container-high border-on-surface/30"
                        : "bg-surface border-on-surface"
                    }`}
                  />

                  {/* Company header */}
                  <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-4 mb-1">
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl md:text-2xl font-bold uppercase tracking-tight">
                      {entry.company}
                    </h3>
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-secondary tracking-widest">
                      {entry.totalPeriod} · {entry.location}
                    </span>
                  </div>

                  {/* Roles */}
                  <div className={`mt-4 ${entry.roles.length > 1 ? "space-y-6" : ""}`}>
                    {entry.roles.map((role) => (
                      <div key={role.title} className="group/role">
                        <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-3">
                          <h4 className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold">
                            {role.title}
                          </h4>
                          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-primary tracking-widest">
                            {role.period}
                          </span>
                        </div>

                        <p className="text-sm text-on-surface/70 leading-relaxed mt-2 max-w-2xl">
                          {role.description}
                        </p>

                        {role.tags && (
                          <div className="flex flex-wrap gap-2 mt-3">
                            {role.tags.map((tag) => (
                              <span
                                key={tag}
                                className="font-[family-name:var(--font-jetbrains-mono)] text-[9px] text-secondary uppercase border border-on-surface/10 px-2 py-1 hover:border-primary-container hover:text-primary transition-colors"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

        {/* Education */}
        <AnimatedSection delay={0.4}>
          <div className="mt-8 pt-12 border-t border-on-surface/10">
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-primary font-bold tracking-[0.3em] uppercase mb-6">
              // EDUCATION
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {education.map((edu) => (
                <div
                  key={edu.school}
                  className="flex flex-col gap-1 p-6 border border-on-surface/10 hover:border-on-surface/20 transition-colors"
                >
                  <span className="font-[family-name:var(--font-space-grotesk)] font-bold text-sm uppercase">
                    {edu.school}
                  </span>
                  <span className="text-sm text-on-surface/70">
                    {edu.degree}
                  </span>
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-secondary tracking-widest mt-1">
                    {edu.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

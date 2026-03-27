"use client";

import AnimatedSection from "./AnimatedSection";

export default function SkillsSection() {
  return (
    <section id="skills" className="py-16 md:py-24 relative">
      <div className="absolute inset-0 grid-dot-bg pointer-events-none" />

      <div className="relative z-10 px-8 md:px-12 max-w-[1400px] mx-auto">
        {/* Header */}
        <AnimatedSection>
          <div className="mb-12 border-l-4 border-primary pl-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-5xl font-bold tracking-tighter uppercase leading-none mb-2">
              Expertise
            </h2>
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-sm text-secondary uppercase tracking-widest">
              Digital Performance & Strategy Toolkit
            </p>
          </div>
        </AnimatedSection>

        {/* Skills Grid */}
        <AnimatedSection delay={0.1}>
          <div className="grid grid-cols-12 gap-0 border-t border-l border-on-surface">
            {/* Strategy & Advisory */}
            <div className="col-span-12 md:col-span-6 border-r border-b border-on-surface p-8 group relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-secondary">
                    01 // STRATEGY
                  </span>
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    architecture
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold uppercase mb-6">
                  Advisory & Due Diligence
                </h3>
                <div className="space-y-4">
                  {[
                    { name: "Digital Maturity Assessment", level: "EXPERT" },
                    { name: "Media Roadmap Design", level: "EXPERT" },
                    { name: "Agency Governance", level: "ADVANCED" },
                    { name: "Budget Optimization", level: "EXPERT" },
                  ].map((tool) => (
                    <div key={tool.name} className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-primary" />
                      <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-widest">
                        {tool.name}
                      </span>
                      <div className="flex-grow border-b border-on-surface/10 border-dotted" />
                      <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-primary">
                        {tool.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Paid Media */}
            <div className="col-span-12 md:col-span-6 border-r border-b border-on-surface p-8 bg-surface-container-low group relative overflow-hidden flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-secondary">
                    02 // ACQUISITION
                  </span>
                  <span
                    className="material-symbols-outlined text-primary"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    ads_click
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold uppercase mb-6">
                  Paid Media
                </h3>
                <div className="space-y-4">
                  {[
                    { name: "Google Ads (Search/Display)", level: "EXPERT" },
                    { name: "Meta Ads (FB/IG)", level: "EXPERT" },
                    { name: "Cross-Channel Strategy", level: "ADVANCED" },
                    { name: "Programmatic / DV360", level: "ADVANCED" },
                  ].map((tool) => (
                    <div key={tool.name} className="flex items-center gap-4">
                      <div className="w-2 h-2 bg-primary" />
                      <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-widest">
                        {tool.name}
                      </span>
                      <div className="flex-grow border-b border-on-surface/10 border-dotted" />
                      <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-primary">
                        {tool.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Analytics */}
            <div className="col-span-12 md:col-span-4 border-r border-b border-on-surface p-8 bg-on-surface text-surface flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-surface/50">
                    03 // MEASUREMENT
                  </span>
                  <span
                    className="material-symbols-outlined text-primary-container"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    monitoring
                  </span>
                </div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold uppercase mb-6">
                  Analytics & Data
                </h3>
              </div>
              <div className="space-y-6">
                {[
                  { name: "GA4 / GTM", pct: "95%" },
                  { name: "Looker Studio", pct: "90%" },
                  { name: "Tag Management", pct: "85%" },
                ].map((item) => (
                  <div key={item.name}>
                    <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-primary-container block mb-1">
                      {item.name}
                    </span>
                    <div className="w-full h-1 bg-surface/10">
                      <div
                        className="h-full bg-primary-container"
                        style={{ width: item.pct }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SEO & Content */}
            <div className="col-span-12 md:col-span-8 border-r border-b border-on-surface p-8 relative group">
              <div className="flex justify-between items-start mb-4">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-secondary">
                  04 // ORGANIC & CONTENT
                </span>
                <span
                  className="material-symbols-outlined text-primary"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  travel_explore
                </span>
              </div>
              <div className="flex flex-col md:flex-row h-full gap-8">
                <div className="w-full md:w-1/2">
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold uppercase mb-4">
                    SEO & Content
                  </h3>
                  <p className="text-sm text-secondary mb-6 leading-relaxed">
                    Technical SEO auditing, content strategy roadmapping,
                    and organic growth acceleration for B2B & B2C.
                  </p>
                  <div className="flex gap-4 flex-wrap">
                    {["SEMRUSH", "AHREFS", "SCREAMING FROG", "CONTENT STRATEGY"].map(
                      (badge) => (
                        <div
                          key={badge}
                          className="border border-on-surface px-4 py-2 font-[family-name:var(--font-jetbrains-mono)] text-[10px]"
                        >
                          {badge}
                        </div>
                      )
                    )}
                  </div>
                </div>
                <div className="w-full md:w-1/2 bg-surface-container-high relative overflow-hidden border-l border-on-surface min-h-[150px]">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-[family-name:var(--font-space-grotesk)] font-black text-6xl opacity-5 select-none uppercase">
                      GROW
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

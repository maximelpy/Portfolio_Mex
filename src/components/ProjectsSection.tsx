"use client";

import AnimatedSection from "./AnimatedSection";

const projects = [
  {
    tag: "FINTECH // GROWTH",
    title: "Neo-Banking Scalability",
    description:
      "Infrastructure overhaul for a pan-European challenger bank targeting rapid user acquisition through algorithmic SEO and performance clusters.",
    metric: "+340%",
    metricLabel: "Organic Traffic",
  },
  {
    tag: "SAAS // RETENTION",
    title: "B2B Retention Engine",
    description:
      "Development of an AI-driven behavioral analytics layer to predict and mitigate enterprise churn through proactive account intervention.",
    metric: "14.2%",
    metricLabel: "Churn Reduction",
  },
  {
    tag: "DEFI // PROTOCOL",
    title: "Protocol Launchpad",
    description:
      "Architecting the tokenomics and initial liquidity pool structure for a decentralized yield-optimizer on Ethereum L2.",
    metric: "$4.2M",
    metricLabel: "Initial Liquidity",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 md:py-24 relative">
      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-12">
        {/* Section Header */}
        <AnimatedSection>
          <div className="mb-12 border-l-2 border-primary-container pl-6">
            <h2 className="text-5xl md:text-6xl font-[family-name:var(--font-space-grotesk)] font-bold tracking-tighter uppercase mb-2">
              Portfolio_Exhibits
            </h2>
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-secondary text-sm tracking-widest">
              SELECTED CASE STUDIES // STRATEGIC EXECUTION
            </p>
          </div>
        </AnimatedSection>

        {/* Case Studies Grid */}
        <AnimatedSection delay={0.15}>
          <div className="grid grid-cols-1 md:grid-cols-3 border border-on-surface/10 divide-y md:divide-y-0 md:divide-x divide-on-surface/10 bg-surface-container-lowest">
            {projects.map((p) => (
              <div
                key={p.tag}
                className="group relative flex flex-col p-8 transition-colors hover:bg-surface-container-low cursor-default"
              >
                <div className="mb-auto">
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-primary bg-primary-container px-2 py-1 mb-6 inline-block">
                    {p.tag}
                  </span>
                  <h3 className="text-2xl font-[family-name:var(--font-space-grotesk)] font-bold uppercase mb-4 leading-none">
                    {p.title}
                  </h3>
                  <p className="text-secondary text-sm leading-relaxed mb-8">
                    {p.description}
                  </p>
                </div>
                <div className="mt-auto">
                  <div className="font-[family-name:var(--font-jetbrains-mono)] text-5xl font-bold text-primary-container mb-2">
                    {p.metric}
                  </div>
                  <div className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-widest text-on-surface">
                    {p.metricLabel}
                  </div>
                </div>
                <div className="absolute bottom-4 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-primary-container">
                    north_east
                  </span>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

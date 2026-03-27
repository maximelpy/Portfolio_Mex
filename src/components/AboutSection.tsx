"use client";

import AnimatedSection from "./AnimatedSection";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  { value: 10, suffix: "+", unit: "YRS", label: "Experience", barWidth: "85%" },
  { value: 50, suffix: "+", unit: "CLIENTS", label: "Portfolio", barWidth: "92%" },
  { value: 12, suffix: "+", unit: "IND.", label: "Sectors", barWidth: "70%" },
];

const capabilities = [
  "Digital Due Diligence",
  "Media Strategy",
  "Performance Marketing",
  "Data Analytics",
];

export default function AboutSection() {
  return (
    <section id="about" className="relative py-16 md:py-24">
      {/* Blueprint grid background */}
      <div className="absolute inset-0 grid-dot-bg pointer-events-none" />

      <div className="relative z-10 px-8 md:px-12 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-12 grid-rows-auto gap-8">
          {/* Section Title */}
          <div className="col-span-12 mb-4">
            <AnimatedSection>
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-5xl md:text-6xl font-bold tracking-tighter text-on-surface uppercase border-l-8 border-primary-container pl-6 leading-[0.85]">
                Digital
                <br />
                <span className="text-secondary opacity-50">Transformation</span>{" "}
                Consultant
              </h2>
            </AnimatedSection>
          </div>

          {/* Profile Image (L-Frame Border) */}
          <div className="col-span-12 lg:col-span-5 l-frame p-4 bg-surface-container-low flex flex-col">
            <AnimatedSection>
              <div className="flex-grow bg-surface-container-highest overflow-hidden relative h-[400px]">
                {/* Placeholder for portrait */}
                <div className="w-full h-full flex items-center justify-center">
                  <div className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-on-surface/20 text-center uppercase tracking-widest">
                    PORTRAIT
                    <br />
                    PLACEHOLDER
                  </div>
                </div>
                <div className="absolute top-0 right-0 p-4">
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-on-surface bg-primary-container px-2 py-1">
                    AVAILABLE_FOR_PROJECTS
                  </span>
                </div>
              </div>
              <div className="mt-4 flex justify-between items-end">
                <div className="font-[family-name:var(--font-space-grotesk)] font-bold text-2xl uppercase">
                  Maxime Lapraye
                </div>
                <div className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-secondary tracking-widest uppercase">
                  Switzerland
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Bio Content */}
          <div className="col-span-12 lg:col-span-7 pl-0 lg:pl-4">
            <AnimatedSection delay={0.1}>
              <div className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-primary mb-4 tracking-[0.3em] uppercase flex items-center gap-2">
                <span className="w-2 h-2 bg-primary-container" /> Mission
              </div>
              <p className="font-[family-name:var(--font-space-grotesk)] text-2xl leading-tight text-on-surface max-w-2xl font-light">
                I transform complex digital questions into concrete action plans.
                In due diligence, I assess digital maturity to reveal where value
                and risks truly lie. In strategy, I build media roadmaps, optimize
                customer journeys, and structure marketing teams that deliver.
              </p>
              <p className="font-[family-name:var(--font-space-grotesk)] text-base leading-relaxed text-secondary max-w-2xl mt-4">
                Advising executives and investors with one obsession: decisions
                based on data, not intuition.
              </p>
            </AnimatedSection>

            {/* Key Figures Bento Grid */}
            <AnimatedSection delay={0.2}>
              <div className="mt-12 grid grid-cols-3 gap-0 border border-on-surface/10 divide-x divide-on-surface/10">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-8 bg-surface hover:bg-surface-container-low transition-colors group"
                  >
                    <div className="font-[family-name:var(--font-jetbrains-mono)] text-xs text-secondary mb-2 uppercase tracking-widest group-hover:text-primary transition-colors">
                      {stat.label}
                    </div>
                    <div className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold text-on-surface">
                      <AnimatedCounter
                        target={stat.value}
                        suffix={stat.suffix}
                      />
                      <span className="text-xs font-[family-name:var(--font-jetbrains-mono)] align-top mt-2 inline-block ml-1">
                        {stat.unit}
                      </span>
                    </div>
                    <div className="mt-4 h-1 w-full bg-surface-container-highest">
                      <div
                        className="h-full bg-primary-container"
                        style={{ width: stat.barWidth }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </AnimatedSection>

            {/* Technical Capabilities */}
            <AnimatedSection delay={0.3}>
              <div className="mt-8 flex items-center gap-4 flex-wrap">
                {capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-secondary uppercase border border-on-surface/10 px-4 py-2"
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}

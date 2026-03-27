"use client";

import AnimatedSection from "./AnimatedSection";

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-16 md:py-24 relative blueprint-grid">
      <div className="relative z-10 px-8 md:px-12 lg:px-24 max-w-[1400px] mx-auto">
        <AnimatedSection>
          <div className="max-w-6xl w-full relative">
            {/* Giant quote mark */}
            <div className="absolute -top-16 -left-12 opacity-20 hidden lg:block">
              <span className="text-[20rem] font-[family-name:var(--font-space-grotesk)] text-primary-container leading-none select-none">
                &ldquo;
              </span>
            </div>

            <div className="relative z-10 space-y-12">
              <div className="inline-block bg-primary-container px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.3em] font-bold text-on-primary-fixed mb-4">
                CLIENT_TESTIMONIAL // 04
              </div>

              <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl md:text-[4.5rem] font-bold leading-[1.05] tracking-tighter text-on-surface max-w-5xl">
                ML doesn&apos;t just deliver a{" "}
                <span className="text-primary">strategy</span>; they deliver a{" "}
                <span className="italic underline decoration-primary-container decoration-4 underline-offset-8">
                  blueprint
                </span>{" "}
                for growth. The clarity of thought is unparalleled.
              </h2>

              <div className="flex flex-col md:flex-row items-start gap-8 pt-12 border-t border-on-surface/10">
                <div className="flex flex-col">
                  <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight uppercase">
                    CEO, Tech Disruptor Corp.
                  </span>
                  <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-widest text-secondary mt-1">
                    Global Strategic Partner
                  </span>
                </div>
                <div className="md:ml-auto flex gap-4">
                  <div className="w-12 h-12 border border-on-surface flex items-center justify-center cursor-pointer hover:bg-surface-container-high transition-colors">
                    <span className="material-symbols-outlined">west</span>
                  </div>
                  <div className="w-12 h-12 bg-on-surface text-surface flex items-center justify-center cursor-pointer hover:bg-on-surface/90 transition-colors">
                    <span className="material-symbols-outlined">east</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Metrics */}
            <div className="mt-20 flex gap-12 border-l border-on-surface/5 pl-8">
              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-secondary uppercase tracking-widest mb-1">
                  ROI_IMPACT
                </span>
                <span className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold">
                  +240%
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-secondary uppercase tracking-widest mb-1">
                  TIME_TO_MARKET
                </span>
                <span className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold">
                  -40%
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-secondary uppercase tracking-widest mb-1">
                  STRATEGIC_DEPTH
                </span>
                <span className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold">
                  L-01
                </span>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

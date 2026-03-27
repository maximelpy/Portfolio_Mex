"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center relative bg-surface overflow-hidden"
    >
      {/* Grid dot background */}
      <div className="absolute inset-0 grid-dot-bg pointer-events-none" />

      <div className="relative z-10 w-full px-8 md:px-16">
        <div className="w-full grid grid-cols-12 gap-8 items-center">
          {/* Left Content: 7 Columns */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-4"
            >
              <span className="w-12 h-[1px] bg-primary" />
              <span className="font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-[0.3em] text-secondary">
                Maxime Lapraye — Consultant
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="font-[family-name:var(--font-space-grotesk)] text-5xl md:text-[5rem] font-bold leading-[0.9] text-on-surface tracking-[-0.04em]"
            >
              TRANSFORMING <br />
              <span className="text-primary-container bg-on-surface px-4">
                DIGITAL
              </span>{" "}
              <br />
              COMPLEXITY <br />
              INTO GROWTH.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="max-w-md font-[family-name:var(--font-inter)] text-lg text-on-surface-variant leading-relaxed border-l border-on-surface/20 pl-6 py-2"
            >
              10+ years navigating between strategy and operations in digital
              marketing. Data-driven decisions, measurable results, no buzzwords.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-6 mt-4"
            >
              <button
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="bg-primary-container text-on-primary-fixed px-10 py-5 font-[family-name:var(--font-space-grotesk)] font-bold text-sm tracking-widest hover:shadow-[4px_4px_0px_#1a1a1a] transition-all active:scale-95 duration-100"
              >
                GET IN TOUCH
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById("experience")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="border border-on-surface px-10 py-5 font-[family-name:var(--font-space-grotesk)] font-medium text-sm tracking-widest hover:bg-surface-container-high transition-all"
              >
                VIEW EXPERIENCE
              </button>
            </motion.div>
          </div>

          {/* Right Visual: 5 Columns */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="col-span-12 lg:col-span-5 relative h-[500px] lg:h-[600px] hidden lg:flex items-center justify-center"
          >
            {/* Architectural Abstract Element */}
            <div className="absolute inset-0 border border-on-surface opacity-10" />
            <div className="absolute top-0 right-0 w-32 h-32 border-r border-t border-on-surface" />
            <div className="absolute bottom-0 left-0 w-32 h-32 border-l border-b border-on-surface" />

            <div className="relative w-full h-full bg-surface-container-low border border-on-surface overflow-hidden group">
              {/* Placeholder visual */}
              <div className="w-full h-full bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-highest flex items-center justify-center">
                <div className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-on-surface/20 text-center uppercase tracking-widest">
                  Digital_Strategy_Framework
                  <br />
                  Performance_Module_Active
                </div>
              </div>

              {/* Overlay Labels */}
              <div className="absolute top-4 left-4 bg-on-surface text-primary-container px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-widest">
                Transformation_Digitale
              </div>
              <div className="absolute bottom-4 right-4 bg-primary-container text-on-primary-fixed px-3 py-1 font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-widest font-bold">
                Performance_Marketing
              </div>

              {/* Artistic Float Elements */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[1px] bg-primary-container/40 rotate-12" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[1px] bg-primary-container/40 -rotate-12" />
            </div>

            {/* Metrics Inset */}
            <div className="absolute -bottom-8 -left-12 bg-surface p-8 border border-on-surface architect-shadow-green">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-8">
                  <div>
                    <p className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-secondary uppercase">
                      Years Experience
                    </p>
                    <p className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold">
                      10+
                    </p>
                  </div>
                  <div className="w-[1px] h-10 bg-on-surface/10" />
                  <div>
                    <p className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-secondary uppercase">
                      Industries
                    </p>
                    <p className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold">
                      12+
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

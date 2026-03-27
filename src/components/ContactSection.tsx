"use client";

import AnimatedSection from "./AnimatedSection";

export default function ContactSection() {
  return (
    <section id="contact" className="relative">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-surface/80 backdrop-blur-md flex justify-between items-center h-16 px-8 md:px-12 border-b border-on-surface/10">
        <div className="font-[family-name:var(--font-jetbrains-mono)] font-bold text-on-surface tracking-widest text-xs uppercase">
          06. LET&apos;S CONNECT
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 bg-primary-container" />
          <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] tracking-[0.2em] uppercase">
            ACCEPTING NEW PROJECTS
          </span>
        </div>
      </div>

      {/* Layout: Image + Form */}
      <div className="grid grid-cols-12 gap-0 border-b border-on-surface/10">
        {/* Left Editorial Image Section */}
        <div className="col-span-12 lg:col-span-5 border-r border-on-surface/10 relative overflow-hidden bg-surface-container-low min-h-[600px]">
          <div className="absolute inset-0 bg-surface-container-high" />
          <div className="relative z-10 p-8 md:p-12 h-full flex flex-col justify-between">
            <div>
              <div className="bg-on-surface inline-block px-6 py-4 mb-8">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl md:text-3xl font-black text-primary-container tracking-tighter leading-none">
                  LET&apos;S WORK TOGETHER
                </h2>
              </div>
              <p className="font-[family-name:var(--font-space-grotesk)] text-4xl md:text-5xl font-extrabold tracking-tighter leading-[0.9] text-on-surface">
                DIGITAL
                <br />
                TRANSFORMATION
                <br />
                & PERFORMANCE
                <br />
                MARKETING.
              </p>
            </div>
            <div className="space-y-6">
              <div className="border-t border-on-surface/10 pt-6">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-on-surface/40 uppercase block mb-2">
                  LOCATION
                </span>
                <p className="font-[family-name:var(--font-jetbrains-mono)] text-sm uppercase">
                  Switzerland — Remote / On-site
                </p>
              </div>
              <div className="border-t border-on-surface/10 pt-6">
                <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-on-surface/40 uppercase block mb-2">
                  LANGUAGES
                </span>
                <p className="font-[family-name:var(--font-jetbrains-mono)] text-sm uppercase">
                  French (Native) / English (Fluent)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="col-span-12 lg:col-span-7 bg-surface-container-lowest p-8 md:p-16">
          <AnimatedSection>
            <div className="max-w-xl">
              <div className="mb-12">
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold tracking-tighter mb-4">
                  SEND A BRIEF
                </h3>
                <p className="text-secondary text-sm leading-relaxed max-w-md">
                  Digital transformation, performance strategy, due diligence
                  or media audit — let&apos;s discuss your project. Response
                  within 24h.
                </p>
              </div>
              <form
                className="space-y-12"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="relative border-b border-on-surface/20 py-2">
                    <label className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-on-surface/40 uppercase block">
                      01. FULL_NAME
                    </label>
                    <input
                      className="w-full bg-transparent border-none p-0 focus:ring-0 font-[family-name:var(--font-jetbrains-mono)] text-sm placeholder:text-on-surface/20 uppercase outline-none"
                      placeholder="REQUIRED"
                      type="text"
                    />
                  </div>
                  <div className="relative border-b border-on-surface/20 py-2">
                    <label className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-on-surface/40 uppercase block">
                      02. EMAIL_ADDRESS
                    </label>
                    <input
                      className="w-full bg-transparent border-none p-0 focus:ring-0 font-[family-name:var(--font-jetbrains-mono)] text-sm placeholder:text-on-surface/20 uppercase outline-none"
                      placeholder="REQUIRED"
                      type="email"
                    />
                  </div>
                </div>
                <div className="relative border-b border-on-surface/20 py-2">
                  <label className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-on-surface/40 uppercase block">
                    03. PROJECT_TYPE
                  </label>
                  <select className="w-full bg-transparent border-none p-0 focus:ring-0 font-[family-name:var(--font-jetbrains-mono)] text-sm uppercase appearance-none cursor-pointer outline-none">
                    <option>DIGITAL TRANSFORMATION</option>
                    <option>PERFORMANCE MARKETING</option>
                    <option>DIGITAL DUE DILIGENCE</option>
                    <option>MEDIA STRATEGY & AUDIT</option>
                    <option>OTHER</option>
                  </select>
                </div>
                <div className="relative border-b border-on-surface/20 py-2">
                  <label className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-on-surface/40 uppercase block">
                    04. BRIEF_SUMMARY
                  </label>
                  <textarea
                    className="w-full bg-transparent border-none p-0 focus:ring-0 font-[family-name:var(--font-jetbrains-mono)] text-sm placeholder:text-on-surface/20 uppercase resize-none outline-none"
                    placeholder="DESCRIBE YOUR PROJECT..."
                    rows={4}
                  />
                </div>
                <div className="pt-6">
                  <button
                    type="submit"
                    className="group flex items-center space-x-6 bg-primary-container text-on-primary-fixed px-10 py-5 font-[family-name:var(--font-space-grotesk)] font-black text-sm tracking-widest hover:translate-x-1 hover:-translate-y-1 transition-transform duration-200"
                  >
                    <span>SEND MESSAGE</span>
                    <span className="material-symbols-outlined text-base">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </AnimatedSection>
        </div>
      </div>

      {/* Contact Links Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-b border-on-surface/10">
        <a
          href="https://www.linkedin.com/in/maximelapraye"
          target="_blank"
          rel="noopener noreferrer"
          className="group p-12 border-r border-on-surface/10 hover:bg-on-surface transition-colors duration-300"
        >
          <div className="flex justify-between items-start mb-12">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-on-surface/40 group-hover:text-primary-container transition-colors uppercase">
              LINKEDIN
            </span>
            <span className="material-symbols-outlined text-on-surface/20 group-hover:text-primary-container transition-colors">
              open_in_new
            </span>
          </div>
          <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold group-hover:text-surface transition-colors">
            CONNECT ON LINKEDIN
          </span>
        </a>
        <a
          href="mailto:maxime.lapraye@gmail.com"
          className="group p-12 border-r border-on-surface/10 hover:bg-on-surface transition-colors duration-300"
        >
          <div className="flex justify-between items-start mb-12">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-on-surface/40 group-hover:text-primary-container transition-colors uppercase">
              EMAIL
            </span>
            <span className="material-symbols-outlined text-on-surface/20 group-hover:text-primary-container transition-colors">
              mail
            </span>
          </div>
          <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold group-hover:text-surface transition-colors">
            MAXIME.LAPRAYE@GMAIL.COM
          </span>
        </a>
        <a
          href="mailto:maxime.lapraye@gmail.com?subject=Project%20Brief"
          className="group p-12 hover:bg-on-surface transition-colors duration-300"
        >
          <div className="flex justify-between items-start mb-12">
            <span className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] text-on-surface/40 group-hover:text-primary-container transition-colors uppercase">
              FREELANCE
            </span>
            <span className="material-symbols-outlined text-on-surface/20 group-hover:text-primary-container transition-colors">
              work
            </span>
          </div>
          <span className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold group-hover:text-surface transition-colors">
            HIRE ME FREELANCE
          </span>
        </a>
      </div>
    </section>
  );
}

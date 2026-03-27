"use client";

import { useState, useEffect } from "react";

const navItems = [
  { id: "hero", label: "Overview", icon: "architecture" },
  { id: "about", label: "Strategy", icon: "analytics" },
  { id: "experience", label: "Experience", icon: "layers" },
  { id: "projects", label: "Case Studies", icon: "layers" },
  { id: "skills", label: "Expertise", icon: "analytics" },
  { id: "testimonials", label: "Testimonials", icon: "format_quote" },
  { id: "contact", label: "Contact", icon: "mail" },
];

export default function SideNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => ({
        id: item.id,
        el: document.getElementById(item.id),
      }));

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = sections[i].el;
        if (el && el.getBoundingClientRect().top <= 200) {
          setActive(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="h-screen w-64 border-r border-on-surface fixed left-0 top-0 flex-col bg-surface z-50 hidden lg:flex architect-shadow">
      {/* Header */}
      <div className="p-8 mt-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-surface-container-high border border-on-surface/10 flex items-center justify-center">
            <span className="material-symbols-outlined text-on-surface-variant">
              architecture
            </span>
          </div>
          <div>
            <h2 className="text-lg font-black text-on-surface leading-none font-[family-name:var(--font-space-grotesk)]">
              MAXIME LAPRAYE
            </h2>
            <p className="font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-widest text-secondary mt-1">
              Digital Consultant
            </p>
          </div>
        </div>

        {/* Nav Items */}
        <div className="flex flex-col space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`flex items-center gap-3 py-3 font-[family-name:var(--font-jetbrains-mono)] text-xs uppercase tracking-widest text-left transition-all ${
                active === item.id
                  ? "text-on-surface border-l-4 border-primary-container pl-4 bg-surface-container-low"
                  : "text-secondary pl-4 hover:bg-surface-container-high"
              }`}
            >
              <span className="material-symbols-outlined text-sm">
                {item.icon}
              </span>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Download CV */}
      <div className="mt-auto p-8 border-t border-on-surface/5">
        <button className="w-full bg-primary-container text-on-primary-fixed py-4 font-[family-name:var(--font-jetbrains-mono)] text-[10px] uppercase tracking-[0.2em] font-bold hover:shadow-[2px_2px_0px_#1a1a1a] transition-shadow active:scale-95 duration-100">
          DOWNLOAD CV
        </button>
      </div>
    </nav>
  );
}

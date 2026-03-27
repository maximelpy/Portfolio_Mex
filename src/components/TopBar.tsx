"use client";

export default function TopBar() {
  return (
    <header className="fixed top-0 w-full z-40 flex justify-between items-center px-8 h-16 bg-surface border-b border-on-surface/10">
      <div className="flex items-center gap-4">
        <span className="text-xl font-bold tracking-tight text-on-surface font-[family-name:var(--font-space-grotesk)]">
          ML
        </span>
        <div className="h-4 w-[1px] bg-on-surface/20" />
        <span className="font-[family-name:var(--font-space-grotesk)] uppercase tracking-tighter text-secondary text-xs">
          DIGITAL_CONSULTANT
        </span>
      </div>
      <nav className="hidden md:flex items-center space-x-8">
        <a
          href="#projects"
          className="text-secondary font-[family-name:var(--font-space-grotesk)] uppercase tracking-tighter text-xs hover:text-primary-container transition-colors duration-200"
        >
          EXPERIENCE
        </a>
        <a
          href="#contact"
          className="text-secondary font-[family-name:var(--font-space-grotesk)] uppercase tracking-tighter text-xs hover:text-primary-container transition-colors duration-200"
        >
          CONTACT
        </a>
        <div className="flex items-center gap-4 ml-4">
          <span className="material-symbols-outlined text-on-surface cursor-pointer hover:text-primary transition-colors">
            grid_view
          </span>
          <span className="material-symbols-outlined text-on-surface cursor-pointer hover:text-primary transition-colors">
            account_circle
          </span>
        </div>
      </nav>
    </header>
  );
}

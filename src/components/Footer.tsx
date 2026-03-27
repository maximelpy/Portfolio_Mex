export default function Footer() {
  return (
    <footer className="flex justify-between items-center py-12 px-8 md:px-12 border-t border-on-surface/10 bg-surface">
      <div className="font-[family-name:var(--font-jetbrains-mono)] font-medium uppercase tracking-widest text-xs text-on-surface/40">
        &copy; 2025 MAXIME LAPRAYE — ALL RIGHTS RESERVED
      </div>
      <div className="flex space-x-12">
        <a
          href="#"
          className="font-[family-name:var(--font-jetbrains-mono)] font-medium uppercase tracking-widest text-xs text-on-surface hover:text-primary-container transition-all duration-300"
        >
          PREVIOUS
        </a>
        <a
          href="#"
          className="font-[family-name:var(--font-jetbrains-mono)] font-medium uppercase tracking-widest text-xs text-primary-container underline underline-offset-8 transition-all duration-300"
        >
          NEXT
        </a>
      </div>
    </footer>
  );
}

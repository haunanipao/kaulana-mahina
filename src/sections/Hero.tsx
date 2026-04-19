// ============================================
// Hero.tsx
// Hello / Aloha 
// ============================================

interface HeroProps {
  label: string;
}

export const Hero = ({ label }: HeroProps) => {
  return (
    <header className="text-center mb-16">
      <div className="hidden sm:block text-3xl uppercase tracking-[0.5em] text-zinc-400 pb-10">
        Kaulana Mahina <br /> Hawaiian Lunar Calendar
      </div>
      <p className="text-7xl font-light tracking-tighter ">
        {label}
      </p>
    </header>
  );
};
  
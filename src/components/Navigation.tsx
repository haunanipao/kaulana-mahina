import React from "react";
import { Logo } from "./Logo";
import { Button } from "./Button";

export const Navigation = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 px-5 py-5 md:px-10 flex justify-between items-center bg-[#0a0514]/80 backdrop-blur-xl border-b border-[var(--color-accent-soft)]/40 shadow-[0_0_15px_rgba(212,80,150,0.4)]">
      <Logo />

      <Button 
        label="Contact"
        variant="ghost" 
        onClick={scrollToContact}
        className="!text-white border border-white/20 whitespace-nowrap shadow-orb-hover cursor-pointer ui-glass-base text-highlight transition-all duration-300"
      />
    </nav>
  );
};

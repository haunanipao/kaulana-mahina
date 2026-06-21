import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

export const CaseStudy = () => {
  return (
    <div className="min-h-screen bg-black text-white font-body p-[20px] md:p-[80px]">
      <motion.nav 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-[50px]"
      >
        <a href="/" className="flex items-center gap-[10px] text-white/50 hover:text-white transition-colors">
          <ArrowLeft size={16} /> Back to Lunar Calendar
        </a>
      </motion.nav>

      <motion.article 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <header className="mb-[80px]">
          <span className="text-primary font-brand uppercase tracking-[0.4em] text-sm block mb-[20px]">Case Study</span>
          <h1 className="text-5xl md:text-7xl font-brand font-bold uppercase tracking-wider mb-[40px]">
            Kaulana Mahina: <br /> Bridging Art & Engineering
          </h1>
          <p className="text-xl md:text-2xl text-white/70 font-light leading-relaxed">
            The development journey of the Hawaiian Lunar Calendar—a digital exhibit exploring the intersection of traditional knowledge, design, and code.
          </p>
        </header>

        <section className="space-y-[40px] mb-[80px]">
          <h2 className="text-3xl font-brand font-bold text-white uppercase tracking-widest border-l-4 border-primary pl-[20px]">
            The Vision
          </h2>
          <p className="text-lg leading-relaxed text-white/80">
            Kaulana Mahina was born from a desire to make the Hawaiian lunar cycle—a sophisticated system of timekeeping—accessible and engaging in a modern digital space. The goal was never to create a generic utility, but to build a digital "exhibit" that honors the depth of Hawaiian moʻolelo (stories).
          </p>
        </section>

        <section className="space-y-[40px] mb-[80px]">
          <h2 className="text-3xl font-brand font-bold text-white uppercase tracking-widest border-l-4 border-primary pl-[20px]">
            Design Philosophy: Art-First
          </h2>
          <p className="text-lg leading-relaxed text-white/80">
            Guided by a background in art, the design aesthetic rejects common web trends in favor of a "museum-style" experience.
          </p>
          <ul className="list-disc list-inside text-lg leading-relaxed text-white/80 space-y-[15px] ml-[20px]">
            <li><strong>Base 10 Metric System:</strong> All spacing (gutters, margins, padding) adheres to a strict 10px increment system for logical consistency.</li>
            <li><strong>High Contrast & Legibility:</strong> Prioritizing AAA standards and large, accessible typography.</li>
            <li><strong>The "MoonDial":</strong> A central interactive component designed for intuitive, non-linear exploration.</li>
          </ul>
        </section>

        <section className="space-y-[40px] mb-[80px]">
          <h2 className="text-3xl font-brand font-bold text-white uppercase tracking-widest border-l-4 border-primary pl-[20px]">
            Technical Journey
          </h2>
          <p className="text-lg leading-relaxed text-white/80">
            The project utilized a modern, performant stack focused on maintainability and interactivity.
          </p>
          <div className="grid md:grid-cols-2 gap-[30px]">
            <div className="p-[30px] rounded-2xl bg-white/5 border border-white/5">
                <h4 className="font-bold mb-[10px]">React & Vite</h4>
                <p className="text-sm text-white/60">Fast, component-based architecture allowing for rapid iterative UI development.</p>
            </div>
            <div className="p-[30px] rounded-2xl bg-white/5 border border-white/5">
                <h4 className="font-bold mb-[10px]">Framer Motion</h4>
                <p className="text-sm text-white/60">Creating the "alive" feeling of the MoonDial through deliberate, physics-based animations.</p>
            </div>
          </div>
        </section>

      </motion.article>
    </div>
  );
};

import React from "react";
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface MoonStoryNavigationProps {
  moonName: string;
  moonId: number;
  onPrev: () => void;
  onNext: () => void;
}

export const MoonStoryNavigation = ({ moonName, moonId, onPrev, onNext }: MoonStoryNavigationProps) => {
  return (
    <div className="bg-white/[0.02] px-[30px] md:px-[80px] py-[25px] border-b border-white/10 flex items-center justify-between gap-[40px]">
      <button 
        onClick={onPrev}
        className="flex items-center gap-[10px] text-white/40 hover:text-white transition-all group cursor-pointer"
      >
        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-xs font-body uppercase tracking-[0.3em]">Prev Moʻolelo</span>
      </button>

      <div className="flex-1 flex justify-center">
         <span className="text-[10px] font-body font-bold uppercase tracking-[0.5em] text-white/40">
           {moonName} • {moonId}
         </span>
      </div>

      <button 
        onClick={onNext}
        className="flex items-center gap-[10px] text-white/40 hover:text-white transition-all group cursor-pointer text-right"
      >
        <span className="text-xs font-body uppercase tracking-[0.3em]">Next Moʻolelo</span>
        <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

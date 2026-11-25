import React from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import { hawaiianDictionary, DICTIONARY_SOURCE, DICTIONARY_CREDIT } from "../data/hawaiianDictionary";

interface HawaiianTermProps {
  term?: string;
  children: React.ReactNode;
  definition?: React.ReactNode;
  source?: string;
  showHighlight?: boolean;
  triggerAsChild?: boolean;
}

export const HawaiianTerm = ({ 
  term, 
  children,
  definition: customDefinition,
  source: customSource,
  showHighlight = true,
  triggerAsChild = false,
}: HawaiianTermProps) => {
  const lookupKey = (term || (typeof children === "string" ? children : "")).toLowerCase();
  const definition = customDefinition || hawaiianDictionary[lookupKey];

  if (!definition) {
    return <>{children}</>;
  }

  const displaySource = customSource || DICTIONARY_SOURCE;
  const displayCredit = customSource ? "Reference" : DICTIONARY_CREDIT;

  return (
    <Popover>
      <PopoverTrigger
        asChild={triggerAsChild}
        className={showHighlight ? "hawaiian-highlight cursor-help underline decoration-dotted decoration-white/20 underline-offset-4 hover:decoration-white/50 transition-colors" : "cursor-pointer"}
      >
        {children}
      </PopoverTrigger>
      <PopoverContent 
        aria-label={term ? `About ${term}` : "Glossary definition"}
        sideOffset={8}
        className="!bg-black border border-white/30 text-white p-6 max-w-sm rounded-[2rem] shadow-[0_25px_60px_rgba(0,0,0,1)] z-[9999]"
      >
        <div className="space-y-3 text-left">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <p className="font-body font-bold text-xl text-[var(--color-accent-soft)] uppercase tracking-widest">
              {lookupKey}
            </p>
          </div>
          <div className="font-body font-light text-base leading-relaxed text-white/90">
            {definition}
          </div>
          <div className="pt-2 flex flex-col gap-1">
            <div className="h-px w-full bg-gradient-to-r from-[var(--color-accent-soft)]/50 to-transparent" />
            <div className="flex justify-between items-center text-[9px] text-white/70 uppercase tracking-[0.08em] font-medium italic">
              <span>{displayCredit}</span>
              <span>{displaySource}</span>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

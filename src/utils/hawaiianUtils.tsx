import React from "react";
import { HawaiianTerm } from "../components/HawaiianTerm";
import { hawaiianDictionary } from "../data/hawaiianDictionary";

interface AutoHighlightProps {
  text: string;
}

/**
 * Escapes regex special characters
 */
const escapeRegExp = (string: string) => {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

/**
 * Component that scans text for Hawaiian terms and wraps the FIRST occurrence 
 * of each term in a HawaiianTerm Popover component.
 */
export const AutoHighlight = ({ text }: AutoHighlightProps) => {
  if (!text) return null;

  // Sort terms by length descending to ensure longer phrases (e.g. "kaulana mahina") 
  // are matched before shorter words within them (e.g. "mahina").
  const terms = Object.keys(hawaiianDictionary).sort((a, b) => b.length - a.length);
  
  if (terms.length === 0) return <>{text}</>;

  // Create a regex to match any of the terms, case-insensitive
  const regex = new RegExp(`(${terms.map(t => escapeRegExp(t)).join('|')})`, 'gi');
  
  const parts = text.split(regex);
  const seenTerms = new Set<string>();

  return (
    <>
      {parts.map((part, i) => {
        const lowerPart = part.toLowerCase();
        
        // If it's a known term and we haven't highlighted it yet in this block
        if (hawaiianDictionary[lowerPart] && !seenTerms.has(lowerPart)) {
          seenTerms.add(lowerPart);
          return <HawaiianTerm key={`${lowerPart}-${i}`} term={lowerPart}>{part}</HawaiianTerm>;
        }
        
        return part;
      })}
    </>
  );
};

import { useState, useEffect } from "react";
import { parseMarkdownStory } from "../utils/storyEngine";
import { getStoryPath } from "../data/storyMap";

// Standard way to load ALL markdown files at once in Vite
const allStories = import.meta.glob('../data/stories/*.md', { query: '?raw', import: 'default', eager: true });

export interface HeroMedia {
  type: "image" | "video";
  url: string;
  alt?: string;
  caption?: string;
  align?: "top" | "center" | "bottom";
  aspect?: "landscape" | "portrait" | "square";
  thumbnail?: string;
}

export interface MoonStoryData {
  title?: string;
  eventDate?: string;
  abstract?: string;
  story: string[];
  heroMedia?: HeroMedia[];
  sources: { label: string; url?: string }[];
}

export const useMoonStory = (moonId: number, initialHistory: MoonStoryData) => {
  const [displayHistory, setDisplayHistory] = useState<MoonStoryData>(initialHistory);

  useEffect(() => {
    const fileName = getStoryPath(moonId);
    if (!fileName) {
      setDisplayHistory(initialHistory);
      return;
    }

    // Look up the content using both relative and clean keys
    const relativeKey = `../data/stories/${fileName}`;
    const cleanKey = fileName;
    
    const storyRaw = (allStories[relativeKey] || allStories[cleanKey]) as string;

    if (storyRaw) {
      const { metadata, story } = parseMarkdownStory(storyRaw);
      // PRIORITY: Markdown content
      setDisplayHistory({
        ...initialHistory,
        title: metadata.title || initialHistory.title,
        abstract: metadata.abstract || initialHistory.abstract,
        eventDate: metadata.eventDate || initialHistory.eventDate,
        story: story.length > 0 ? story : initialHistory.story,
        // CRITICAL FIX: Only fallback if the metadata is actually missing or empty
        heroMedia: (metadata.heroMedia && metadata.heroMedia.length > 0) ? metadata.heroMedia : initialHistory.heroMedia,
        sources: (metadata.sources && metadata.sources.length > 0) ? metadata.sources : initialHistory.sources
      });
    } else {
      // FALLBACK: Original moons.ts content
      setDisplayHistory(initialHistory);
    }
  }, [moonId, initialHistory]);

  return displayHistory;
};

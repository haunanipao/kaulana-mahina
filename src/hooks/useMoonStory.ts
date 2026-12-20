import { useMemo } from "react";
import { parseMarkdownStory, type StoryBlock } from "../utils/storyEngine";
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
  story: (string | StoryBlock)[];
  heroMedia?: HeroMedia[];
  sources: { label: string; url?: string }[];
}

export const useMoonStory = (moonId: number, initialHistory: MoonStoryData) =>
  useMemo(() => {
    const fileName = getStoryPath(moonId);
    const storyRaw = fileName && allStories[`../data/stories/${fileName}`];
    if (typeof storyRaw !== "string") return initialHistory;

    const { metadata, story } = parseMarkdownStory(storyRaw);
    return {
      ...initialHistory,
      title: metadata.title || initialHistory.title,
      abstract: metadata.abstract || initialHistory.abstract,
      eventDate: metadata.eventDate || initialHistory.eventDate,
      story: story.length ? story : initialHistory.story,
      heroMedia: metadata.heroMedia?.length ? metadata.heroMedia : initialHistory.heroMedia,
      sources: metadata.sources?.length ? metadata.sources : initialHistory.sources,
    };
  }, [moonId, initialHistory]);

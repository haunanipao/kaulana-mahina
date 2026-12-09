/**
 * The Story Engine handles the conversion of Markdown stories
 * into the data format needed by the MoonInfoCards.
 */

export interface StoryMetadata {
  slug: string;
  title: string;
  eventDate: string;
  abstract: string;
  heroMedia: any[];
  sources: any[];
}

type StoryTextBlock = { type: "paragraph" | "heading" | "quote"; text: string };

export type StoryBlock = StoryTextBlock | {
  type: "image";
  src: string;
  alt: string;
  caption?: string;
};

const parseStoryBody = (body: string): StoryBlock[] => {
  const blocks: StoryBlock[] = [];
  let pending: StoryTextBlock | undefined;

  const flush = () => {
    if (pending) blocks.push(pending);
    pending = undefined;
  };

  for (const rawLine of body.split("\n")) {
    const line = rawLine.trim();
    if (!line || /^#\s/.test(line)) {
      flush();
      continue;
    }

    const heading = /^#{2,6}\s+(.+)$/.exec(line);
    if (heading) {
      flush();
      blocks.push({ type: "heading", text: heading[1] });
      continue;
    }

    const image = /^!\[([^\]]*)\]\(((?:https:\/\/|\/(?!\/))[^\s)]+)(?:\s+"([^"]*)")?\)$/.exec(line);
    if (image) {
      flush();
      const [, alt, src, caption] = image;
      blocks.push({ type: "image", src, alt, caption });
      continue;
    }

    const quote = /^>\s?(.*)$/.exec(line);
    const type = quote ? "quote" : "paragraph";
    const text = quote ? quote[1].trim() : line;
    if (!text) {
      flush();
      continue;
    }

    if (pending?.type === type) {
      pending.text += " " + text;
    } else {
      flush();
      pending = { type, text };
    }
  }

  flush();
  return blocks;
};

export const parseMarkdownStory = (rawContent: string): { metadata: StoryMetadata; story: StoryBlock[] } => {
  const metadata: StoryMetadata = {
    slug: "",
    title: "",
    eventDate: "",
    abstract: "",
    heroMedia: [],
    sources: [],
  };

  // Match only the opening frontmatter and its closing delimiter line.
  const frontmatter = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)^---[ \t]*(?:\r?\n|$)/m.exec(rawContent);
  if (!frontmatter || frontmatter.index !== 0) {
    return { metadata, story: parseStoryBody(rawContent) };
  }

  try {
    const json = frontmatter[1].trim();
    // Decap uses the custom delimiter in place of the outer JSON braces.
    Object.assign(metadata, JSON.parse(json.startsWith("{") ? json : `{${json}}`));
  } catch (error) {
    console.error("[StoryEngine] Failed to parse frontmatter as JSON:", error);
  }

  return { metadata, story: parseStoryBody(rawContent.slice(frontmatter[0].length)) };
};

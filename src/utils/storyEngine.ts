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

export const parseMarkdownStory = (rawContent: string): { metadata: StoryMetadata, story: string[] } => {
  const parts = rawContent.split('---');
  
  // Default metadata
  const metadata: any = {
    slug: "",
    title: "",
    eventDate: "",
    abstract: "",
    heroMedia: [],
    sources: []
  };

  if (parts.length < 3) {
    return { metadata, story: rawContent.split('\n').filter(l => l.trim() !== '') };
  }

  // The frontmatter is now strictly JSON
  const frontmatterStr = parts[1].trim();
  const storyBody = parts.slice(2).join('---');

  try {
    const jsonMetadata = JSON.parse(frontmatterStr);
    Object.assign(metadata, jsonMetadata);
  } catch (e) {
    console.error(`[StoryEngine] Failed to parse frontmatter as JSON:`, e);
  }

  const story = storyBody.split('\n')
    .map(l => l.trim())
    .filter(l => l !== '')
    .filter(l => !l.startsWith('# '));

  return { metadata: metadata as StoryMetadata, story };
};

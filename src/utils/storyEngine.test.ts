import { describe, expect, it } from "vitest";
import { parseMarkdownStory } from "./storyEngine";

describe("parseMarkdownStory", () => {
  it("preserves JSON metadata and groups wrapped prose, headings, and quotes", () => {
    const raw = [
      "---",
      '{"title":"A --- B","heroMedia":[{"url":"/story.png"}],"sources":[{"label":"Archive"}]}',
      "---",
      "# A duplicate title",
      "First line",
      "continues here.",
      "",
      "## At sea",
      "> A quoted line",
      "> continues here.",
      "",
      '![Moon texture](/moons/15.png "Full Moon artwork")',
      "Plain prose again.",
    ].join("\r\n");

    expect(parseMarkdownStory(raw)).toMatchObject({
      metadata: { title: "A --- B", heroMedia: [{ url: "/story.png" }], sources: [{ label: "Archive" }] },
      story: [
        { type: "paragraph", text: "First line continues here." },
        { type: "heading", text: "At sea" },
        { type: "quote", text: "A quoted line continues here." },
        { type: "image", src: "/moons/15.png", alt: "Moon texture", caption: "Full Moon artwork" },
        { type: "paragraph", text: "Plain prose again." },
      ],
    });
  });

  it("reads JSON frontmatter saved by Decap with custom delimiters", () => {
    const raw = '---\n"title": "Edited in Decap",\n"sources": [{"label":"Archive"}]\n---\n\n## At sea';
    expect(parseMarkdownStory(raw)).toMatchObject({
      metadata: { title: "Edited in Decap", sources: [{ label: "Archive" }] },
      story: [{ type: "heading", text: "At sea" }],
    });
  });

  it("keeps prose and its dash punctuation when the file has no frontmatter", () => {
    expect(parseMarkdownStory("One --- two.\n\nThree.").story).toEqual([
      { type: "paragraph", text: "One --- two." },
      { type: "paragraph", text: "Three." },
    ]);
  });
});

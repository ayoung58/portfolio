// Topics group projects, experience and certifications in the sidebar category menu.
// Tag items with one or more topics in their data file. Add a topic here, then tag content.
export const topics = ["Software", "Data & ML", "Security", "Games & AR", "Leadership"] as const;

export type Topic = (typeof topics)[number];

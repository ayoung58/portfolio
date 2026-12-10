// Beyond Code content. Edit freely.
export type Hobby = { id: string; name: string; blurb?: string };
export type HobbyPhoto = { src: string; alt: string; caption?: string };

export const hobbies: Hobby[] = [
  { id: "tennis", name: "Tennis", blurb: "TPA instructor certification." },
  { id: "ballroom", name: "Ballroom dance", blurb: "Also ran UBC Dance Club's Gala Ball as event manager." },
  { id: "running", name: "Running", blurb: "Half marathon at the Great Trek 2026 in 1:43 (real time), top third of the M20-29 division." },
  { id: "ultimate", name: "Ultimate frisbee" },
  { id: "drawing", name: "Drawing" },
  { id: "game-design", name: "Game design", blurb: "Designing mechanics and worlds, as in my Unity projects." },
  { id: "travel", name: "Traveling", blurb: "Heading to Singapore on exchange in 2027." },
];

// Photos for the carousel: put files in /public/beyond/ and list them here.
// While this array is empty, three clearly marked placeholders are shown.
export const hobbyPhotos: HobbyPhoto[] = [
  // { src: "/beyond/tennis.jpg", alt: "Alvin coaching tennis", caption: "Tennis" },
];

export const hobbyPhotoPlaceholders = ["Tennis", "Ballroom", "Drawing"];

// YouTube channel. Leave `url` empty to show a TODO note instead of a link.
export const youtube = {
  label: "My YouTube channel",
  description: "TODO: one line about what you post.",
  url: "", // TODO: add your channel URL
};

// Beyond Code content. Edit freely.
export type Hobby = { id: string; name: string; blurb?: string };
export type HobbyPhoto = { src: string; alt: string; caption?: string };

export const hobbies: Hobby[] = [
  { id: "languages", name: "Languages", blurb: "Fluent in both English and Mandarin (and a touch of French)." },
  { id: "tennis", name: "Tennis", blurb: "Certificed TPA instructor and recreational player." },
  { id: "ballroom", name: "Ballroom dance", blurb: "Competitive dancer and previous Gala Ball organizer for the UBC Dance Club." },
  { id: "running", name: "Running", blurb: "Half marathon at the Great Trek 2026 in 1:43:30, top third of the M20-29 division." },
  { id: "ultimate", name: "Ultimate frisbee", blurb: "Played on the UBC Ultimate intramurals team." },
  { id: "drawing", name: "Drawing", blurb: "Currently drawing every day on a journey to create digital art." },
  { id: "game-design", name: "Game design", blurb: "Designing mechanics and worlds, as in my Unity projects." },
  { id: "travel", name: "Traveling", blurb: "Heading to National University of Singapore on an exchange term in Winter 2027." },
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
  description: "Previous projects, and likely a vlogging channel in the future.",
  url: "https://www.youtube.com/@yalvin1058", // TODO: add your channel URL
};

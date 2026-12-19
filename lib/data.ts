/**
 * data.ts — single source of truth for all static content on the AGP Music site.
 */

export type Streaming = {
  spotify: string;
  appleMusic: string;
  youtubeMusic: string;
};

export type Song = {
  id: number;
  title: string;
  duration?: string;
  streaming: Streaming;
};

export type Member = {
  id: number;
  initials: string;
  name: string;
  role: string;
  focus: string;
  image?: string;
};

export type GalleryShowcaseItem = {
  id: string;
  title: string;
  caption: string;
  category: string;
  year: string;
  image: string;
  aspect: "square" | "portrait";
};

export type GalleryItem = {
  id: number;
  caption: string;
  image: string;
};

/** Returns true when a URL is configured with a real destination (not a REPLACE placeholder). */
export function isRealUrl(url?: string): url is string {
  return Boolean(url && !url.includes("REPLACE"));
}

/* ------------------------------------------------------------------ */
/* Group identity                                                      */
/* ------------------------------------------------------------------ */

export const group = {
  shortName: "AGP Music",
  fullName: "Assemblage of Gospel Propellers",
  monogram: "AGP",
  logo: "/images/AGPLogo.jpeg",
  hashtag: "#AGPPropellers",
  tagline: "Propelling the Gospel through music.",
  mission: "We do not perform. We propel.",
  email: "bookings@agpmusic.org",
  est: "2024",
  location: "Worldwide · Sent Out",
};

/* ------------------------------------------------------------------ */
/* Commission & Scripture                                              */
/* ------------------------------------------------------------------ */

export const commission = {
  label: "The Commission",
  scripture: "Go into all the world and preach the gospel to all creation.",
  reference: "Mark 16:15",
};

export const quotes = {
  gallery: "Let everything that has breath praise the Lord.",
  galleryRef: "Psalm 150:6",
};

/* ------------------------------------------------------------------ */
/* Album                                                               */
/* ------------------------------------------------------------------ */

export const album = {
  title: "Prophecy Fulfilled",
  year: 2024,
  trackCount: 8,
  coverArt: "/images/banner_new.png",
  description:
    "A debut offering of white garment gospel worship and proclamation from the Brotherhood of the Cross and Star (BCS) — eight songs born from surrendered hearts, lifting the name of God and propagating the Gospel from the sanctuary into the streets.",
  streaming: {
    spotify: "https://open.spotify.com/album/2kOSW9hp0qnnzFvuT0bQYw",
    appleMusic: "http://itunes.apple.com/album/id/6777018051",
    youtubeMusic:
      "https://music.youtube.com/playlist?list=OLAK5uy_kfkviCPrTBI8PIGGUy_Up7XoDIJcJ6ZDw&si=oxByOe8KIsK5wUUe",
  } as Streaming,
  spotifyEmbedUrl: "https://open.spotify.com/embed/album/2kOSW9hp0qnnzFvuT0bQYw",
};

/* ------------------------------------------------------------------ */
/* Songs (verified against Prophecy Fulfilled release artwork)         */
/* ------------------------------------------------------------------ */

export const songs: Song[] = [
  {
    id: 1,
    title: "Alpha and Omega",
    duration: "3:26",
    streaming: {
      spotify:
        "https://open.spotify.com/track/7lnXveCsDACqC1afyMT2tg?si=3SVGYF2oRtmKnV4MvGLlpwE",
      appleMusic: album.streaming.appleMusic,
      youtubeMusic: album.streaming.youtubeMusic,
    },
  },
  {
    id: 2,
    title: "Ami Mkpodu Mmo",
    streaming: { ...album.streaming },
  },
  {
    id: 3,
    title: "Here Comes the Ruler",
    streaming: { ...album.streaming },
  },
  {
    id: 4,
    title: "I Am Working on It",
    streaming: { ...album.streaming },
  },
  {
    id: 5,
    title: "I Will Never Get Tired",
    streaming: { ...album.streaming },
  },
  {
    id: 6,
    title: "Seek Ye First",
    streaming: { ...album.streaming },
  },
  {
    id: 7,
    title: "The Father Has Come",
    streaming: { ...album.streaming },
  },
  {
    id: 8,
    title: "The Only Oga",
    streaming: { ...album.streaming },
  },
];

/* ------------------------------------------------------------------ */
/* Members                                                             */
/* ------------------------------------------------------------------ */

export const members: Member[] = [
  {
    id: 1,
    initials: "01",
    name: "Lead Vocalist",
    role: "Worship & Lead Vocals",
    focus: "Carrying the melodic call and congregation-facing proclamation.",
  },
  {
    id: 2,
    initials: "02",
    name: "Vocalist",
    role: "Harmony & Vocal Ministry",
    focus: "Anchoring choral arrangement and prayerful vocal blend.",
  },
  {
    id: 3,
    initials: "03",
    name: "Music Director",
    role: "Musical Direction",
    focus: "Shaping live arrangements, dynamics, and band cohesion.",
  },
  {
    id: 4,
    initials: "04",
    name: "Producer",
    role: "Production & Sound",
    focus: "Crafting the sonic clarity and studio stewardship of every release.",
  },
];

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

export const galleryShowcase: GalleryShowcaseItem[] = [
  {
    id: "prophecy-fulfilled-cover",
    title: "Prophecy Fulfilled",
    caption:
      "Official debut album artwork featuring the full eight-track release and ministry crest.",
    category: "Debut Release",
    year: "2024",
    image: "/images/banner_new.png",
    aspect: "square",
  },
  {
    id: "agp-emblem",
    title: "The A·G·P Music Emblem",
    caption:
      "Sapphire, royal crimson, and burnished gold — the official seal of Assemblage of Gospel Propellers.",
    category: "Identity",
    year: "2024",
    image: "/images/AGPLogo.jpeg",
    aspect: "square",
  },
];

/** Populate with live concert and studio photography when available. */
export const liveArchiveItems: GalleryItem[] = [];

/* ------------------------------------------------------------------ */
/* Social links                                                        */
/* ------------------------------------------------------------------ */

export const socialLinks = {
  instagram: "https://instagram.com/REPLACE",
  youtube: "https://youtube.com/REPLACE",
  facebook: "https://facebook.com/REPLACE",
};

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Music", href: "/music" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
];

/* ------------------------------------------------------------------ */
/* Mission pillars (Home & About)                                      */
/* ------------------------------------------------------------------ */

export const missionPillars = [
  {
    id: "gospel",
    numeral: "01",
    title: "The Gospel",
    body: "The message we carry — the good news of Jesus Christ, crucified and risen, offered freely to all who will hear.",
  },
  {
    id: "music",
    numeral: "02",
    title: "The Music",
    body: "The vehicle we use — songs of worship and proclamation, crafted to move hearts and lift the name of God.",
  },
  {
    id: "mission",
    numeral: "03",
    title: "The Mission",
    body: "The mandate we answer — to go into all the world, propagate and propel the Gospel, one song and one soul at a time.",
  },
];

/* ------------------------------------------------------------------ */
/* About page content                                                  */
/* ------------------------------------------------------------------ */

export const about = {
  heroTitle: "Who We Are",
  heroSubtitle:
    "A Brotherhood of the Cross and Star (BCS) white garment gospel music collective set apart to propagate one message — the Gospel of Jesus Christ.",
  storyLabel: "Our Story",
  storyHeading: "Born to propel the Gospel through song.",
  storyImage: "/images/AGPLogo.jpeg",
  story: [
    "Assemblage of Gospel Propellers began as a conviction before it was ever a sound. A handful of worshippers within the Brotherhood of the Cross and Star (BCS), bound by a shared hunger to see the Gospel move, gathered with a single question: what if our music did more than fill a room — what if it propagated the message of Christ into every place it reached?",
    "Out of that question, AGP Music was born. Rooted in white garment gospel worship, we are not entertainers chasing a stage; we are messengers entrusted with good news. Every melody we write, every harmony we lift, is shaped by one aim — to propel the Gospel of God forward, from the sanctuary into the streets, the homes, and the hearts of all who will listen.",
    "Our convictions are simple and unshakable. We believe the Gospel is the power of God for salvation. We believe worship is warfare and proclamation. And we believe that a song, surrendered fully to Him, can reach where a sermon sometimes cannot — softening, stirring, and sending.",
    "“Prophecy Fulfilled” is the first fruit of that calling: a debut offering born from surrendered hearts. It is only the beginning. As long as there are people who have not heard, we will keep singing — not to perform, but to propel.",
  ],
  mandate: {
    label: "Our Mandate",
    scripture: "Go into all the world and preach the gospel to all creation.",
    reference: "Mark 16:15",
  },
  membersLabel: "The Propellers",
  membersHeading: "The voices behind the sound",
};

/* ------------------------------------------------------------------ */
/* Event types for the contact form                                   */
/* ------------------------------------------------------------------ */

export const eventTypes = [
  "Church Service",
  "Concert",
  "Conference",
  "Festival",
  "Other",
];

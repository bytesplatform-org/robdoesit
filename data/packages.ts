/* ============================================================
   ROB DOES IT — BOOKING PACKAGES
   Prices are set by the owner. Edit here, they update on both
   the home page and the Work With Rob page.
   ============================================================ */

export type Pack = {
  id: "spotlight" | "headliner" | "all-access";
  index: string;
  name: string;
  price: number;
  currency: string;
  tagline: string;
  includes: string[];
  /* shown in bold under the inclusions */
  note?: string;
  cta: string;
  popular?: boolean;
};

/* section header above the three cards */
export const packagesIntro = {
  label: "ROB DOES IT / EVENT EXPERIENCES",
  kicker: "Your Event. Your Spotlight. Rob Does It.",
  heading: ["FULL-SERVICE MEDIA.", "ZERO PRODUCTION HASSLE."],
  body: "Rob Does It handles the shooting, interviewing, editing, and publishing—so you can focus on your event while we handle the content.",
};

const NO_ASSIST = "No client production assistance required";

export const packages: Pack[] = [
  {
    id: "spotlight",
    index: "01",
    name: "SPOTLIGHT",
    price: 250,
    currency: "USD",
    tagline: "Capture the moment.",
    includes: [
      "1 hour on-site",
      "5 VIP interviews",
      "Full-Service shooting, editing & uploading",
      "All interviews published on Instagram, YouTube, TikTok & Facebook",
      "Crowd engagement",
    ],
    note: NO_ASSIST,
    cta: "BOOK SPOTLIGHT",
  },
  {
    id: "headliner",
    index: "02",
    name: "HEADLINER",
    price: 400,
    currency: "USD",
    tagline: "Build the buzz.",
    includes: [
      "2 hours on-site",
      "10 VIP & crowd interviews",
      "Full-Service shooting, editing & uploading",
      "All interviews published on Instagram, YouTube, TikTok & Facebook",
      "Crowd engagement",
      "1 pre-event promotional reel",
      "2 Instagram Stories during the event",
    ],
    note: NO_ASSIST,
    cta: "BOOK HEADLINER",
    popular: true,
  },
  {
    id: "all-access",
    index: "03",
    name: "ALL ACCESS",
    price: 500,
    currency: "USD",
    tagline: "The complete event experience.",
    includes: [
      "4 hours on-site",
      "15 VIP & crowd interviews",
      "Full-Service shooting, editing & uploading",
      "All interviews published on Instagram, YouTube, TikTok & Facebook",
      "Crowd engagement",
      "1 pre-event promotional reel",
      "3 Instagram Stories during the event",
      "Professional MC & event hosting",
    ],
    note: NO_ASSIST,
    cta: "BOOK ALL ACCESS",
  },
];

export const customWork = {
  title: "NEED SOMETHING CUSTOM?",
  body: "Some rooms need a different plan. If your event doesn't fit in a box, it probably belongs here.",
  items: [
    "Recurring events",
    "Brand partnerships",
    "Larger activations",
    "Festival coverage",
    "Hosting only",
    "Interview only",
    "Podcast partnerships",
  ],
  cta: "LET'S BUILD IT",
};

export const steps = [
  {
    index: "01",
    title: "BOOK",
    body: "Tell Rob about the event — what it is, who's in the room and what you want people to feel.",
  },
  {
    index: "02",
    title: "SHOWTIME",
    body: "Rob arrives ready to host, interact and interview. The mic comes out and the room opens up.",
  },
  {
    index: "03",
    title: "CREATE",
    body: "The night becomes interviews, vertical clips and cinematic footage while it's still happening.",
  },
  {
    index: "04",
    title: "AMPLIFY",
    body: "You get social-ready content built to keep the event alive online long after the lights go down.",
  },
];

export const audiences = [
  "MUSIC EVENTS",
  "FASHION SHOWS",
  "RED CARPETS",
  "AWARD SHOWS",
  "BRAND ACTIVATIONS",
  "NIGHTLIFE",
  "CREATOR EVENTS",
  "CONFERENCES",
  "PRIVATE EVENTS",
  "FESTIVALS",
];

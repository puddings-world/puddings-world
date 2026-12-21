// Public "Now building" copy for the home page. Refreshed weekly from the
// owner's private development notes; keep it to what is fine to say out loud.
//
// Format for whoever (or whatever) regenerates this file:
// - `note`: one or two sentences. Wrap the one or two phrases a skimming
//   reader should catch in `**double asterisks**`; nothing else is parsed.
// - `href`: only public GitHub repos or pages already on this site.
// - `projects`: slugs from data/projects.json that the item is about (for
//   example ["paperfact"] or ["kaikou-claude", "clip-claude"]). The world map
//   on /projects lights those nodes up with this note; leave it out when the
//   item is about nothing listed there.
// - `image`: optional screenshot under public/now/, 16:9, 1280×720, kept
//   under ~150 KB (it is served as-is, bypassing the image optimizer, which
//   hung on a UI screenshot). Cards without one get a monogram tile instead.

export type NowItem = {
  title: string;
  note: string;
  href?: string;
  image?: string;
  projects?: string[];
};

export const now = {
  updated: "2026-12-21",
  items: [
    {
      title: "Mapetite",
      projects: ["mapetite"],
      note: "I'm building a **browser extension that curates food places on top of Google Maps**. This week the search line learned to take **several areas and a food in one sentence**, the in-view filter now follows the map as it moves, and Google's own side pane and search dropdown get out of the way.",
      image: "/now/mapetite.jpg",
    },
    {
      title: "Windoalls & session restore",
      projects: ["windoalls", "visual-impression"],
      note: "I'm building **terminal tooling that tracks and restores AI coding sessions** across tabs, reboots and crashes. The cross-platform restore extension shipped five releases this week: it **records the terminal arrangement without moving focus**, matches stored sessions to shells incrementally, and says why when it skips a reading.",
    },
    {
      title: "SurgeryOCR",
      projects: ["surgeryocr"],
      note: "I'm maintaining an **OCR tool that reads device readouts off ophthalmic surgery video**. This week I **retrained the recognisers for two machine types on the cases they used to get wrong**, and tightened how the readout regions are cropped.",
      href: "/projects/surgeryocr",
    },
    {
      title: "Paperfact",
      projects: ["paperfact"],
      note: "I'm building **Paperfact, a desktop reader that turns any paper into a guided reading session**: AI commentary paragraph by paragraph, a citation map, and a reading queue across venues. It was a quiet week here; the latest addition lets the app **open a single paper straight into the window that is already running**.",
      image: "/now/paperfact.jpg",
    },
    {
      title: "Assistant Hub",
      projects: ["assistant-hub"],
      note: "I'm building a **personal command centre** that every project and tool reports into. No new features this week; I'm living with the recent ones, **keyboard-first task lists and a dedicated workspace window** that opens beside whatever I'm working on, to see how they hold up day to day.",
      image: "/now/assistant-hub.jpg",
    },
    {
      title: "Street KTV & Mandopop pipeline",
      projects: ["streetperformermaster", "mandpopdatapipeline", "reprise-studio"],
      note: "I'm running a **music line from dataset to stage**: MandpopDataPipeline turns Mandarin pop into separated stems and time-aligned lyrics, Reprise Studio renders those into abstract lyric videos, and Street KTV is the gig-side app, a **performer app on Android with a live audience songbook on this site**. It was a quiet week on this line.",
      href: "/playground/street-ktv-menu",
      image: "/now/street-ktv.png",
    },
    {
      title: "This site",
      note: "I'm keeping this site as a mount surface for the tools above. The **projects page and its world map rebuild themselves every week** from GitHub and from this summary; next up are more lyrics on the musings page and a tidier project order.",
      href: "/projects",
      image: "/now/this-site.png",
    },
    {
      title: "Vocal restoration research",
      note: "I'm exploring **diffusion-based restoration of degraded singing voice**. I've finished a **survey of the main posterior-sampling approaches**, their limits and the open problems; the next step is picking a first hands-on experiment on real audio.",
    },
    {
      title: "Cataract surgery video analysis",
      projects: ["cataract-vision-lab"],
      note: "I'm running a **research line on cataract surgery video**, with a **first study scoped around capsulorhexis**, the step where the lens capsule is opened. Nothing new to show this week.",
    },
    {
      title: "Smarter AI for Romance of the Three Kingdoms XI",
      projects: ["san11-smart-ai"],
      note: "I'm studying **how the original game AI actually decides** before building a smarter one on top. An **unattended static-research loop** keeps running daily at low priority, with each finding checked by an independent read-only review; a full map of the game's legal actions is still ahead, and strategy work stays on hold until then.",
    },
    {
      title: "Agent CLI companions",
      projects: ["kaikou-claude", "clip-claude", "listen-claude"],
      note: "I'm keeping **three small companions for terminal coding agents**: Kaikou for Chinese voice input, Clip for pasting screenshots where the CLI has no image paste, Listen for spoken replies. No new features this week; next for Kaikou is a **speech-recognition comparison on my own recordings**.",
      href: "/projects/kaikou-claude",
    },
    {
      title: "A talk on AI agents",
      note: "I'm preparing a **popular-science talk on AI agents, from how they work to how to use them**, for May 2027. The outline is drafted; the format and logistics are still being settled.",
    },
  ] satisfies NowItem[],
};

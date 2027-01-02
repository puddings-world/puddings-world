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
  updated: "2026-12-28",
  items: [
    {
      title: "Mapetite",
      projects: ["mapetite"],
      note: "I'm building a **browser extension that curates food places on top of Google Maps**. This week was about clearer searching: **every condition now shows next to the result count**, an empty list says which condition to drop, and a search can be stopped midway.",
      image: "/now/mapetite.jpg",
    },
    {
      title: "Paperfact",
      projects: ["paperfact"],
      note: "I'm building **Paperfact, a desktop reader that turns any paper into a guided reading session**, with AI commentary, citation maps and notes. The next version is in progress: **reading that syncs across devices**, and reports whose claims link back to the exact passage they came from.",
      href: "/projects/paperfact",
      image: "/now/paperfact.jpg",
    },
    {
      title: "Assistant Hub",
      projects: ["assistant-hub"],
      note: "I'm building a **personal command centre that every project and tool reports into**, where nothing counts as done until I confirm it. Agents now work in **their own workspace window, one keystroke away**, and I'm settling its layout through daily use.",
      image: "/now/assistant-hub.jpg",
    },
    {
      title: "Mandopop pipeline & Reprise Studio",
      projects: ["mandpopdatapipeline", "reprise-studio", "streetperformermaster"],
      note: "I'm keeping a **music line that runs from dataset to stage**: MandpopDataPipeline turns Mandarin pop into separated stems and time-aligned lyrics, and Reprise Studio turns covers into **abstract lyric videos**. It was a quiet week here, and Street KTV, the gig-side app, is paused.",
      href: "/playground/street-ktv-menu",
      image: "/now/street-ktv.png",
    },
    {
      title: "This site",
      note: "I'm keeping this site as a home for the tools above. The projects page has a **world map of every project**, lit up by this weekly summary and refreshed from GitHub activity.",
      href: "/projects",
      image: "/now/this-site.png",
    },
    {
      title: "Windoalls & session restore",
      projects: ["windoalls", "visual-impression"],
      note: "I'm building **terminal tooling that tracks and restores AI coding sessions** across tabs, reboots and crashes: windoalls for the Windows terminal, visual-impression per project on Windows, macOS and Linux. This week's fix: **a renamed tab is no longer mistaken for a dead session**.",
      href: "/projects/visual-impression",
    },
    {
      title: "SurgeryOCR",
      projects: ["surgeryocr"],
      note: "I'm maintaining an **OCR tool that reads device readouts off ophthalmic surgery video**. This month I **retrained its models on the cases they were weakest at**.",
      href: "/projects/surgeryocr",
    },
    {
      title: "Cataract surgery video analysis",
      projects: ["cataract-vision-lab"],
      note: "I'm running a **research line on cataract surgery video**, starting from reproductions of published segmentation and phase-recognition baselines. The first study is scoped around **capsulorhexis**, the step where the lens capsule is opened.",
    },
    {
      title: "Vocal restoration",
      note: "I'm studying **how diffusion models can restore degraded singing recordings**. The survey of existing methods and their limits is written up, and I'm now **choosing the first experiment**.",
    },
    {
      title: "Smarter AI for Romance of the Three Kingdoms XI",
      projects: ["san11-smart-ai"],
      note: "I'm studying **how the original game AI actually decides** before building a smarter one on top. I've set up an **unattended research loop whose findings each get an independent review**; strategy work stays on hold until the game's legal actions are fully mapped.",
    },
    {
      title: "Agent CLI companions",
      projects: ["kaikou-claude", "clip-claude"],
      note: "I'm maintaining **small companions for terminal coding agents**: Kaikou for Chinese voice input, Clip for pasting screenshots where the CLI has no image paste. Clip has no new features planned; next for Kaikou is a **speech-recognition comparison on my own recordings**.",
      href: "/projects/kaikou-claude",
    },
    {
      title: "Project starter & agent profiles",
      note: "I'm reviewing the **starter kit behind my new projects** to decide which parts should be optional. Growing out of it is an early-stage **cross-platform CLI that keeps AI agent profiles isolated from each other** on one machine.",
    },
    {
      title: "A talk on AI agents",
      note: "I'm preparing a **general-audience talk on AI agents, from principles to practice**. It is at the outline stage.",
    },
  ] satisfies NowItem[],
};

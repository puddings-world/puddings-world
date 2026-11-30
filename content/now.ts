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
  updated: "2026-11-30",
  items: [
    {
      title: "Assistant Hub",
      projects: ["assistant-hub"],
      note: "I'm building a **personal command centre** that every project and tool reports into. It was the busiest line this week: **each open agent conversation now shows how full its context window is**, a line started on Codex or Antigravity resumes its own conversation, and a new event radar picks up things worth attending from a shared list of my interests.",
      image: "/now/assistant-hub.jpg",
    },
    {
      title: "Mapetite",
      projects: ["mapetite"],
      note: "I'm building a **browser extension that curates food places on top of Google Maps**. This week the tag panel became keyboard-friendly, so I can **find a tag by typing** and fold the panel and condition rows with a key; ratings and a visit log have just been merged and are waiting for real-world testing.",
      image: "/now/mapetite.jpg",
    },
    {
      title: "Paperfact",
      projects: ["paperfact"],
      note: "I'm building **Paperfact, a desktop reader that turns any paper into a guided reading session**: AI commentary paragraph by paragraph, a citation map, and a reading queue across venues. After a heavy stretch it had a quiet week; the latest addition lets the app **open a single paper straight into the window that is already running**.",
      image: "/now/paperfact.jpg",
    },
    {
      title: "Street KTV & Mandopop pipeline",
      projects: ["streetperformermaster", "mandpopdatapipeline", "reprise-studio"],
      note: "I'm running a **music line from dataset to stage**: MandpopDataPipeline turns Mandarin pop into separated stems and time-aligned lyrics, Reprise Studio renders those into abstract lyric videos, and Street KTV is the gig-side app, a **performer app on Android with a live audience songbook on this site**. Another quiet week on this line.",
      href: "/playground/street-ktv-menu",
      image: "/now/street-ktv.png",
    },
    {
      title: "This site",
      note: "I'm keeping this site as a mount surface for the tools above. The **projects page has a world map of every project**, lit up by this weekly summary; next on the list are song lyrics for the musings page and a tidier project order.",
      href: "/projects",
      image: "/now/this-site.png",
    },
    {
      title: "Vocal restoration research",
      note: "I'm starting a **research line on restoring degraded singing voice with diffusion models**. The survey stage is done, covering the main posterior-sampling methods, their limitations and the open problems; next I'm **picking the first experiment on real audio**.",
    },
    {
      title: "Windoalls & session restore",
      projects: ["windoalls", "visual-impression"],
      note: "I'm building **Windows terminal tooling that tracks and restores AI coding sessions** across tabs, reboots and crashes. This week the attention lamps got more honest: **a question I looked at but left unanswered lights its lamp again**, and a tab caught in the middle of asking keeps a single lamp instead of two.",
    },
    {
      title: "Cataract surgery video analysis",
      projects: ["cataract-vision-lab"],
      note: "I'm running a **research line on cataract surgery video**, with a first study scoped around capsulorhexis. This week I laid out a **submission calendar of conference and journal deadlines through 2027** to plan the work against.",
    },
    {
      title: "Smarter AI for Romance of the Three Kingdoms XI",
      projects: ["san11-smart-ai"],
      note: "I'm studying **how the original game AI actually decides** before building a smarter one on top. An **unattended static-research loop** runs daily at low priority, each finding checked by an independent read-only review; it has finished its first pass on city durability and moved on to the next city stat, while strategy work stays on hold.",
    },
    {
      title: "Agent CLI companions",
      projects: ["kaikou-claude", "clip-claude", "listen-claude"],
      note: "I'm keeping **three small companions for terminal coding agents**: Kaikou for Chinese voice input, Clip for pasting screenshots where the CLI has no image paste, Listen for spoken replies. This week Kaikou got a responsiveness fix that **keeps its keyboard hook clear of slow background checks**; a speech-recognition comparison on my own recordings is still next.",
      href: "/projects/kaikou-claude",
    },
    {
      title: "Agent profiles & project starter",
      note: "I'm designing a **cross-platform CLI that keeps several AI coding-agent accounts isolated from one another**, each profile with its own allowed directories and personal-data guardrails. It grows out of my shared new-project starter, which I'm also reviewing to decide what belongs in every project and what should be opt-in.",
    },
    {
      title: "SurgeryOCR",
      projects: ["surgeryocr"],
      note: "I'm maintaining an **OCR tool that reads device readouts off ophthalmic surgery video**. It ships its trained models with machine-aware setup; **no changes this week**.",
      href: "/projects/surgeryocr",
    },
  ] satisfies NowItem[],
};

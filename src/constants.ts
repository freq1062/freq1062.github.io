/**
 * Central config for the personal site.
 * Edit this to update your info — no need to touch components.
 */

export const SITE = {
  /** Shown in the nav bar and page title */
  handle: "Alex Min",
  /** Full name, shown in the about section */
  name: "Alex Min",
  /** SEO default title */
  title: "Alex Min — personal site",
  /** Brief tagline under the hero greeting */
  subtitle: "student · machine learning · space enthusiast",
} as const;

export const HERO = {
  greeting: "Hello, welcome to my website!",
  line2: "So glad to have found you in this vast universe.",
} as const;

export const ABOUT = {
  /** Paragraphs shown in the about section. Each entry is a separate <p>. */
  paragraphs: [
    "I'm a student who spends most of my time building things with machine learning. I'm drawn to problems that feel unsolvable — fraud detection in graph data, turning a messy room scan into a usable 3D model, anything that requires stitching together ideas from different fields.",
    "I'm an INTJ, which mostly means I think a lot more than I talk. If we met in person I'd probably listen more than I'd speak, and I definitely wouldn't bring up any of this. But here on my little corner of the internet, I figure it's okay to be a bit more open about what I'm working on.",
  ],
  /** Shown as a compact list of interests */
  interests: ["machine learning", "graph neural networks", "3D reconstruction", "space", "procedural generation"],
} as const;

export const PROJECTS = [
  {
    title: "Unsupervised GNN for Fraud Detection",
    description:
      "A graph neural network that detects fraudulent activity without labeled training data. Uses unsupervised representation learning on transaction graphs to surface anomalous patterns.",
    status: "completed",
    tags: ["GNN", "unsupervised learning", "fraud detection"],
  },
  {
    title: "RoomScan → 3D Model Pipeline",
    description:
      "A pipeline that lets users scan a room with their phone and get a textured 3D model. From there you can rearrange furniture, change lighting, or export for games. Still very much a work in progress.",
    status: "in progress",
    tags: ["3D reconstruction", "NeRF", "computer vision", "interactive"],
  },
] as const;

export const BLOG = {
  /** URL of your self-hosted blog */
  url: "https://blog.example.com",
  description:
    "I write about ML projects, experiments, and things I'm learning. The blog is self-hosted and built with a custom markdown renderer that supports interactive React components embedded directly in posts.",
} as const;

export const CONTACT = {
  email: "",
  github: "https://github.com/freq1062",
  /** Relative path to your resume PDF in the public/ folder */
  resume: "/resume.pdf",
  /** Label for the resume link */
  resumeLabel: "Resume (PDF)",
} as const;

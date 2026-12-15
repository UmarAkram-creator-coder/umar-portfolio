// Single source of truth for real site content.
// Everything here is exactly what Umar provided in the Phase 0 handoff — nothing invented.
// Fields he hasn't provided yet are simply absent, not filled with placeholder copy.

// The one place the production URL lives. metadataBase, the share image,
// robots.txt, sitemap.xml, the manifest and the JSON-LD all read it, so a
// domain change is a one-line edit. Confirmed as the production domain.
export const site = {
  url: "https://umarakram.dev",
};

export const identity = {
  name: "Umar Akram",
  role: "Frontend Developer & UI/UX Designer",
  location: "Kharian, Pakistan",
  timezone: "PKT (UTC+5)",
};

export const hero = {
  eyebrow: "Hi, I am Umar —",
  headline: "Web Developer & UI/UX Designer who builds fast, beautiful, user-friendly websites.",
  supporting:
    "I combine graphic design, UI/UX, and frontend development to create responsive websites that look professional and drive results.",
  ctaLabel: "View My Work",
  ctaHref: "#work",
  availability: "Open to new projects",
};

export const about = {
  paragraphs: [
    "I started out building small HTML/CSS sites and learning the fundamentals through hands-on practice. Now I focus on React and Next.js, with a strong emphasis on clean JavaScript and modern frontend patterns. I enjoy designing and developing landing pages, dashboards, and simple web apps that feel fast, look professional, and support business goals.",
    "Long term, I'm building toward a role as a frontend engineer who can lead UI projects from concept and design through to deployment and iteration.",
  ],
};

export const services = [
  {
    name: "Website Development",
    description: "Building responsive websites with modern frontend technologies.",
  },
  {
    name: "React Development",
    description: "Building interactive and responsive interfaces with React.",
  },
  {
    name: "WordPress",
    description: "Creating and customizing WordPress websites.",
  },
  {
    name: "Landing Pages",
    description:
      "Designing and developing focused landing pages with strong visual hierarchy and clear calls-to-action.",
  },
  {
    name: "UI Implementation",
    description: "Turning interface designs into polished responsive frontend experiences.",
  },
  {
    name: "Graphic Design",
    description: "Creating visual design work including branding and logo design.",
  },
];

// Per explicit instruction: "Use only" this list — CMS/Design entries that
// appeared in an earlier pass were dropped, not merged in silently.
export const skills = ["HTML", "CSS", "JavaScript", "Tailwind CSS", "React.js", "Next.js"];

export type Project = {
  slug: string;
  name: string;
  // Small label shown above the title (e.g. "Graphic Design").
  category?: string;
  what?: string;
  why?: string;
  role?: string;
  techStack?: string[];
  features?: string[];
  image: string;
  imageAlt: string;
  // Real intrinsic pixel dimensions, read directly from the source files —
  // used to size each image's container at its true aspect ratio instead of
  // forcing every project into the same box (avoids letterboxing or cropping).
  imageWidth: number;
  imageHeight: number;
  liveUrl?: string;
  repoUrl?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    slug: "portfolio-website",
    name: "Portfolio Website",
    what:
      "A personal portfolio site that showcases my projects, skills, and background as a web developer with UI/UX and graphic design skills.",
    why:
      "To have a professional online presence where clients and recruiters can see my work, understand what I offer, and contact me easily.",
    role:
      "Designed the layout and visual style, structured the content, and built the full frontend using semantic HTML, modern CSS, and JavaScript. Also optimized it for responsiveness, performance, and basic accessibility.",
    // Exact wording preserved as supplied — the React vs. Next.js distinction is
    // explicitly unconfirmed; do not resolve it to one framework.
    techStack: ["HTML", "CSS", "JavaScript", "React/Next.js", "Tailwind"],
    image: "/images/projects/portfolio-website.webp",
    imageAlt: "Portfolio website — collage of homepage and detail screenshots",
    imageWidth: 1837,
    imageHeight: 884,
  },
  {
    slug: "clothing-store-landing-page",
    name: "Clothing Store Landing Page",
    what:
      "A responsive landing page for an online clothing store, designed to showcase products, highlight brand identity, and encourage visitors to explore the catalog or make a purchase.",
    why:
      "To practice designing and building a conversion-focused landing page with strong visuals, clear calls-to-action, and a clean layout suitable for an e-commerce brand.",
    role:
      "Designed the page layout and visual style, created the hero section, product highlights, and call-to-action sections, and implemented the full responsive frontend. Focused on typography, spacing, and color choices to match a modern clothing brand aesthetic.",
    techStack: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind"],
    features: [
      "Hero section with headline, subhead, and primary CTA",
      "Featured products / collections section",
      "Responsive navigation and mobile-friendly layout",
      "Clean, brand-oriented visual design",
      "Consistent spacing and typography",
    ],
    image: "/images/projects/clothing-store.webp",
    imageAlt: "Fluid Fashion clothing store landing page — collage of homepage and detail screenshots",
    imageWidth: 1132,
    imageHeight: 506,
  },
  {
    slug: "the-cliffs",
    name: "The Cliffs",
    category: "Website Design & Frontend Development",
    image: "/images/projects/the-cliffs.webp",
    imageAlt: "The Cliffs website hero — a clifftop house with an infinity pool overlooking the coast at sunset",
    imageWidth: 1822,
    imageHeight: 891,
    liveUrl: "https://made-by-umar.netlify.app",
  },
  {
    slug: "logo-design-project",
    name: "Logo Design Project",
    category: "Graphic Design",
    image: "/images/projects/logo-design.webp",
    imageAlt: "Umar Akram monogram logo, business card, and brand mark presentation",
    imageWidth: 1254,
    imageHeight: 1254,
    note:
      "Shown as a visual work sample — the design brief, tools, and process for this project haven't been provided yet, so no case-study description is included.",
  },
];

export const contact = {
  email: "umar.hayatt144@gmail.com",
  phone: "+923416618817",
  responseTime: "Within 24 hours",
};

export const social = [
  { label: "GitHub", href: "https://github.com/UmarAkram-creator-coder" },
  { label: "Instagram", href: "https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&utm_medium=copy_link&utm_content=r93n3nb" },
  { label: "Facebook", href: "https://www.facebook.com/share/1DWrPiufhX/" },
  { label: "Snapchat", href: "https://www.snapchat.com/add/umarhayat7635?share_id=Fi_zPBn_51E&locale=en-US" },
];

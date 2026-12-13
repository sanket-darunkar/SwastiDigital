export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide icon name
  tags: string[];
  whatsappMessage: string;
}

export const SERVICES: Service[] = [
  {
    id: "social-media",
    title: "Social Media Management",
    description:
      "Planning, posting, engagement, and consistent growth across Instagram, Facebook, and YouTube. We manage your brand voice daily.",
    icon: "Share2",
    tags: ["Instagram", "Facebook", "YouTube", "Daily Posts"],
    whatsappMessage:
      "Hi Swastidigital, I'm interested in Social Media Management for my brand. Can we discuss?",
  },
  {
    id: "content-creation",
    title: "Content Creation",
    description:
      "Reels, videos, posters, and high-impact visual storytelling crafted to perform on every platform.",
    icon: "Video",
    tags: ["Reels", "Videos", "Graphics", "Posters"],
    whatsappMessage:
      "Hi Swastidigital, I need Content Creation — reels, videos & graphics for my brand. Let's connect.",
  },
  {
    id: "meta-ads",
    title: "Meta & Google Ads",
    description:
      "Performance-driven ad campaigns for leads, reach, and conversions. ROI-focused strategy backed by data.",
    icon: "TrendingUp",
    tags: ["Meta Ads", "Google Ads", "Lead Generation", "Conversions"],
    whatsappMessage:
      "Hi Swastidigital, I want to run Meta & Google Ads for my business. Can you help?",
  },
  {
    id: "election-campaign",
    title: "Election Campaign Management",
    description:
      "Digital election strategy, political branding, viral reels, and voter influence. 2.5M+ views achieved.",
    icon: "Flag",
    tags: ["Political Branding", "Election Strategy", "Viral Content"],
    whatsappMessage:
      "Hi Swastidigital, I need a Digital Election Campaign strategy. Please get in touch.",
  },
  {
    id: "website-development",
    title: "Website Development",
    description:
      "Professional, responsive websites built for performance, SEO, and long-term brand credibility.",
    icon: "Globe",
    tags: ["Responsive", "SEO", "Performance", "Modern Design"],
    whatsappMessage:
      "Hi Swastidigital, I'm looking for website development for my business. Let's talk.",
  },
  {
    id: "brand-identity",
    title: "Logo & Visual Identity",
    description:
      "Logos and brand visuals that reflect trust, strength, and clarity. Scalable across digital and print.",
    icon: "Layers",
    tags: ["Logo Design", "Brand Identity", "Visual Design"],
    whatsappMessage:
      "Hi Swastidigital, I need a Logo & Brand Identity designed. Can we connect?",
  },
  {
    id: "script-generation",
    title: "Script Writing",
    description:
      "Powerful scripts for reels, speeches, ads, and campaign videos. Words that influence and convert.",
    icon: "FileText",
    tags: ["Reel Scripts", "Speech Writing", "Ad Copy"],
    whatsappMessage:
      "Hi Swastidigital, I need Script Writing for reels and ads. Let's discuss.",
  },
  {
    id: "brand-strategy",
    title: "Brand Strategy",
    description:
      "Clear positioning, compelling messaging, and long-term digital growth planning for your brand.",
    icon: "Target",
    tags: ["Positioning", "Messaging", "Growth Planning"],
    whatsappMessage:
      "Hi Swastidigital, I want a comprehensive Brand Strategy for my business. Can we talk?",
  },
];

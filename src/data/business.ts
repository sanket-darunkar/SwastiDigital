// ─── Swastidigital Business Data ────────────────────────────────────────────
// Source: Old website repo + verified business information

export const BUSINESS = {
  name: "Swastidigital",
  legalName: "Swastik Digital",
  tagline: "Your Vision, Our Strategy",
  headline: "Strategy, Content, Ads & Design — All Under One Roof.",
  subheadline:
    "We help brands and leaders grow digitally through smart planning, powerful storytelling, and performance-driven marketing solutions.",
  description:
    "Swastidigital is a performance-focused digital marketing agency in Nagpur helping brands grow through strategy, creativity, and data-driven execution. We work at the intersection of content, technology, and analytics to build strong digital presence and measurable results.",
  founded: "September 11, 2024",
  location: "Nagpur, Maharashtra, India",
  phone: "+91 8080488129",
  phoneRaw: "+918080488129",
  whatsapp: "918080488129",
  email: "swastikdigitalofficial@gmail.com",
  instagramAgency: "https://www.instagram.com/swastikdigitalofficial/",
  instagramFounder1: "https://www.instagram.com/iamkrishnanikhade/",
  instagramFounder2: "https://www.instagram.com/krishnaposthere/",
  youtubeFounder1: "https://www.youtube.com/@krishnanikhadevlogs",
  youtubeFounder2: "https://www.youtube.com/@iamkrishnanikhade",
  logo: "https://raw.githubusercontent.com/sanket-darunkar/SwastidigitalOnline-Old-/main/public/swastikdigitallogo.png",
  founderImage: "https://raw.githubusercontent.com/sanket-darunkar/SwastidigitalOnline-Old-/main/public/founder.JPG",
};

export const WHATSAPP_MESSAGES = {
  general: "Hi Swastidigital, I'm interested in your services. Can we connect?",
  startProject: "Hi Swastidigital, I'd like to start a project. Can we discuss my requirements?",
  consultation: "Hi Swastidigital, I'd like a free consultation. Please help me with my digital marketing needs.",
  portfolio: "Hi Swastidigital, I saw your portfolio and I'm interested in working together.",
};

export function getWhatsAppUrl(message: string = WHATSAPP_MESSAGES.general): string {
  return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`;
}

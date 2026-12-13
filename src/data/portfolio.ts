export interface PortfolioAsset {
  logo?: string;
  images?: string[];
  videos?: string[];
  thumbnail?: string;
}

export interface PortfolioItem {
  id: number;
  clientName: string;
  category: string[];
  description: string;
  results?: string[];
  impact?: string[];
  appreciation?: string;
  assets: PortfolioAsset;
  featured?: boolean;
  stats?: { label: string; value: string }[];
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 4,
    clientName: "Mukesh Jiwtode – Personal Branding",
    category: ["Personal Branding", "Political Campaign", "Digital Marketing"],
    featured: true,
    description:
      "Built and managed the personal brand of Shri Mukesh Jiwtode (Shiv Sena) delivering strategic reels and political storytelling that generated 2.5+ million views within 25 days during the Nagar Sevak Election 2025.",
    results: [
      "2.5+ million views in 25 days",
      "Complete Instagram & Facebook transformation",
      "Viral reel strategy aligned with voter sentiment",
    ],
    stats: [
      { label: "Views in 25 Days", value: "2.5M+" },
      { label: "Platform", value: "Instagram & Facebook" },
      { label: "Campaign Duration", value: "25 Days" },
    ],
    assets: {
      images: [
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615418/DSC09109_1_1_sw3nbo_iyvzdm.jpg",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615419/0df9111c-0941-4c7b-a3ee-b3e34b40df3c_3_g1tmmb_jspb2f.jpg",
      ],
      videos: [
        "https://youtube.com/shorts/xGOe9VjQ104?si=yn0Uc9UK7d2pdPs2",
        "https://youtube.com/shorts/NYPhYYfuE84?si=hxC9XDgnpvHT3b2o",
        "https://youtube.com/shorts/toDR2Dx_6Bg?si=Et7WZ9RIUSAKnLlT",
        "https://youtube.com/shorts/OWbs6REIgLU?si=r0vB5NFp0xpXhVRm",
      ],
    },
  },
  {
    id: 1,
    clientName: "DCM Maharashtra – Eknath Shinde",
    category: ["Political Digital Campaign", "Election Campaign"],
    featured: true,
    description:
      "Executed a focused digital content project during the visit of Hon'ble Deputy Chief Minister Shri Eknath Shinde. Issue-based reels, speech scripts, and strategic social media storytelling.",
    results: [
      "Enhanced digital visibility among target voters",
      "Strong reach and engagement across Instagram",
      "Consistent messaging across digital channels",
    ],
    assets: {
      images: [
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615812/155962521_98f4522e-3f6b-4677-82ac-fcf8ae941b38.jpg_iddta3.jpg",
      ],
      videos: [
        "https://youtube.com/shorts/nGQg7hryoDQ?si=jhrTz3ya_Kr20-YF",
        "https://youtube.com/shorts/HWvtg2vS818?si=5MCIr_5apEI5VNiL",
        "https://youtube.com/shorts/5WfMVjwhIPA?si=Y9IR6ft1Rhu0ZLl4",
        "https://youtube.com/shorts/HH_pRuU5Qf4?si=xu62vdT-T5_QJt8m",
        "https://youtube.com/shorts/N0nt2IGz_vU?si=0mQbJMxJI2ZcrVED",
      ],
    },
  },
  {
    id: 2,
    clientName: "Techfest IIT Bombay – Nagpur Zonals",
    category: ["Event Aftermovie", "Video Production"],
    featured: true,
    description:
      "Official aftermovie for Techfest IIT Bombay Zonals (Nagpur) capturing the complete event journey in a high-energy cinematic narrative.",
    assets: {
      images: [
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615368/Logo_techfest_ywjzri_oqolub.jpg",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615792/freepik__adjust__91771_reimj9.png",
      ],
      videos: ["https://www.youtube.com/watch?v=lVJmtl3rIsw"],
    },
  },
  {
    id: 3,
    clientName: "Babulal Ice Cream",
    category: ["Digital Marketing", "Social Media Management", "Brand Strategy"],
    featured: true,
    description:
      "Complete Instagram page redesign, daily creative content, promotional reels, and franchise inauguration coverage for Babulal Ice Cream.",
    assets: {
      logo: "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770616993/babulal_icecream_logo_for_display_1_1_f0s9cg_zia4oc_1_tfgrju.png",
      images: [
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615779/WhatsApp_Image_2026-02-06_at_9.43.13_PM_qsi7sc.jpg",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615400/ICE_CREAM_ICE_CREAM_ICE_CREAM_ICE_CREAM_1_copy_1_uzu02i_wtzwmo.png",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615390/add_this_as_work_2_xyjdgo_lc9qjz.png",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615392/flyer_back_1_zshxdi_e4g4eh.png",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615394/IMG_4099_1_gtulht_ayrypj.jpg",
      ],
      videos: [
        "https://youtube.com/shorts/OHSTifNESIk?si=K5h57PKeBbuKZwcH",
        "https://youtube.com/shorts/eQhBvlfDAtA?si=RUp5qtPFp5_bpOSI",
      ],
    },
  },
  {
    id: 5,
    clientName: "Ashwamedh – PCE Nagpur",
    category: ["Digital Campaign", "Event Promotion", "Content Creation"],
    featured: false,
    description:
      "Infotainment-driven digital promotion for Priyadarshini College of Engineering's flagship event. Appreciated personally by LTJSS Chairman and senior academic leaders.",
    appreciation:
      "Personally appreciated by Dr. Satish Chaturvedi, Chairman LTJSS, and senior academic leaders for effectiveness in enhancing outreach.",
    results: [
      "Increased event visibility and digital awareness",
      "Strong engagement through podcast-led content",
      "Personal appreciation from LTJSS leadership",
    ],
    assets: {
      images: [
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615778/WhatsApp_Image_2026-02-06_at_9.58.03_PM_ptee5o.jpg",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615433/_DSC3124_2_mqpdxr_vvhkpr.jpg",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615448/IMG_8301_tqicnd_ekry44.jpg",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615446/IMG_7965_ncdcyh_xuipn2.jpg",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615442/IMG_3025_zswdxt_kyr8rv.jpg",
      ],
      videos: [
        "https://youtube.com/shorts/K6PoMpYhJJw?si=_RK4oxuoC58K4tqL",
        "https://youtube.com/shorts/dKpjWfC7zWs?si=t7OX2kHF5Ug6n6EG",
        "https://youtu.be/4MH_KsjrWE8?si=crLvLeRm7M0PfyPS",
      ],
    },
  },
  {
    id: 6,
    clientName: "Prakash Giratkar – Nagarsevak Campaign",
    category: ["Political Campaign", "Graphic Design", "Video Production"],
    featured: false,
    description:
      "Digital election campaign with political videos, promotional posters, and strategic scripts for Nagar Sevak Election 2025.",
    results: [
      "Strong and professional digital election presence",
      "Clear voter-focused messaging driving engagement",
      "Effective digital visibility during the campaign",
    ],
    assets: {
      images: [
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615410/PHOTO-2025-11-30-15-10-16_bwfmwp_x7bwum.jpg",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615408/PHOTO-2025-11-20-21-48-29_hnzsog_ckfng8.jpg",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615405/edited_wit5my_in3y1e.jpg",
      ],
      videos: [
        "https://youtube.com/shorts/AU0FaGPmZR0?si=OmzUjAQCFBGgUjVq",
        "https://youtube.com/shorts/4ZV-6X2DsEU?si=QETRGiOx-6WlB9Vj",
      ],
    },
  },
  {
    id: 7,
    clientName: "Logo Design & Visual Identity",
    category: ["Branding", "Logo Design", "Visual Identity"],
    featured: false,
    description:
      "Logos crafted for weddings, eyecare brands, and event campaigns. Scalable, timeless, purpose-driven identity design.",
    assets: {
      images: [
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615778/WhatsApp_Image_2026-02-06_at_9.59.25_PM_sf7awz.jpg",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615355/Wedding_Logo_White_u1okef_nmadmt.png",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615355/junghare_opticals_d5a06x_r2ic7c.png",
      ],
    },
  },
  {
    id: 8,
    clientName: "Video Editing & Visual Storytelling",
    category: ["Video Editing", "Visual Storytelling", "Content Production"],
    featured: false,
    description:
      "End-to-end video editing solutions across news-based incident coverage, USA-based vlogs, and documentary films. Partnered with Sahyadricha Rakhandar news channel, international vlogging creators, and documentary research projects.",
    assets: {
      images: [
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615777/WhatsApp_Image_2026-02-06_at_10.01.46_PM_guehis.jpg",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615253/videographer-uses-software-create-visual-effects-video-projects-while-relaxing-with-music_1_fbjtoo_mildfm.jpg",
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615253/vlogger-making-sport-tutorials_takus5_vp54og.jpg",
      ],
    },
  },
  {
    id: 9,
    clientName: "MLA Election Campaign – Mukesh Jiwtode",
    category: ["Political Campaign", "Election Strategy", "Digital Marketing"],
    featured: false,
    description:
      "MLA election 2024 campaign with ground-first content, daily reels, and digital amplification across Instagram and Facebook.",
    results: [
      "Expanded audience reach and improved engagement",
      "Strengthened brand and voter recognition",
      "Integrated digital and on-ground campaign impact",
    ],
    assets: {
      images: [
        "https://res.cloudinary.com/dz2xiv9nr/image/upload/v1770615812/155962521_98f4522e-3f6b-4677-82ac-fcf8ae941b38.jpg_iddta3.jpg",
      ],
      videos: [
        "https://youtube.com/shorts/2VBrL7ddIkI?si=1m4GZkJV6tJ0p-X",
        "https://youtube.com/shorts/Y2KMFgbkZWA?si=LoMAbtXWitjK0dT8",
        "https://youtube.com/shorts/l6MY26dfcec?si=3UY6rvqg6L7F31yY",
      ],
    },
  },
];

export function getFeaturedProjects(): PortfolioItem[] {
  return PORTFOLIO_ITEMS.filter((p) => p.featured);
}

export function getYouTubeId(url: string): string | null {
  const shortMatch = url.match(/youtube\.com\/shorts\/([^?&/]+)/);
  if (shortMatch) return shortMatch[1];
  const watchMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^?&/]+)/);
  if (watchMatch) return watchMatch[1];
  return null;
}

export function getYouTubeThumbnail(url: string): string {
  const id = getYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : "";
}

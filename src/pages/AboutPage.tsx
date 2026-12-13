import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS, getWhatsAppUrl, WHATSAPP_MESSAGES } from "../data/business";
import { useScrollReveal } from "../hooks/useScrollReveal";

function YoutubeIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
    </svg>
  );
}

function InstagramIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

const STATS = [
  { value: "2024", label: "Founded" },
  { value: "50+", label: "Projects Delivered" },
  { value: "2.5M+", label: "Views Generated" },
  { value: "8+", label: "Services Offered" },
];

const VALUES = [
  {
    title: "Integrity",
    description: "Transparent communication, honest reporting, and delivery on every promise.",
  },
  {
    title: "Intent",
    description: "Every campaign and content piece is backed by clear purpose and business goals.",
  },
  {
    title: "Impact",
    description: "Measuring success in real growth, real conversions, and real brand value.",
  },
];

export default function AboutPage() {
  useScrollReveal(".reveal");

  useEffect(() => {
    document.title = "About Us – Swastidigital";
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-20">
      <div className="container-site">
        {/* Hero */}
        <div className="reveal mb-20">
          <div className="text-eyebrow mb-4">About Swastidigital</div>
          <h1 className="text-h1 text-white mb-6 max-w-3xl">
            Building Digital Momentum{" "}
            <span className="text-accent">With Intention</span>
          </h1>
          <p className="text-body-lg max-w-2xl">
            {BUSINESS.description}
          </p>
        </div>

        {/* Stats */}
        <div className="reveal grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {STATS.map((stat) => (
            <div key={stat.label} className="glass-card p-6 text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-accent mb-2">
                {stat.value}
              </div>
              <div className="text-xs text-white/45 font-medium tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-24">
          <div className="reveal glass-card p-8 md:p-10">
            <div className="text-eyebrow mb-5">Our Vision</div>
            <p className="text-body-lg text-white/80">
              To become a trusted digital growth partner that shapes powerful brands, influences meaningful conversations, and sets new benchmarks in strategic digital communication across India.
            </p>
          </div>
          <div className="reveal glass-card p-8 md:p-10">
            <div className="text-eyebrow mb-5">Our Mission</div>
            <p className="text-body-lg text-white/80">
              To deliver data-driven, creative, and result-oriented digital solutions that help brands and leaders connect authentically with their audience — combining strategy, storytelling, and technology to create measurable digital impact.
            </p>
          </div>
        </div>

        {/* Images */}
        <div className="reveal grid grid-cols-1 lg:grid-cols-2 gap-6 mb-24">
          <div className="rounded-2xl overflow-hidden aspect-[4/3]">
            <img
              src="https://raw.githubusercontent.com/sanket-darunkar/SwastidigitalOnline-Old-/main/public/vision.JPG"
              alt="Swastidigital Vision"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="rounded-2xl overflow-hidden aspect-[4/3]">
            <img
              src="https://raw.githubusercontent.com/sanket-darunkar/SwastidigitalOnline-Old-/main/public/mission.JPG"
              alt="Swastidigital Mission"
              className="w-full h-full object-cover object-bottom"
              loading="lazy"
            />
          </div>
        </div>

        {/* Core Values */}
        <div className="reveal mb-24">
          <div className="text-eyebrow mb-6">Core Values</div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VALUES.map((v, i) => (
              <div key={v.title} className="glass-card p-7 flex flex-col gap-4">
                <span className="text-4xl font-extrabold text-accent/20 leading-none">
                  0{i + 1}
                </span>
                <h3 className="text-sm font-bold text-white">{v.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Founder Section */}
        <div className="reveal mb-20">
          <div className="text-eyebrow mb-8">Founder's Note</div>
          <div className="glass-card overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr]">
              {/* Founder image */}
              <div className="relative h-72 lg:h-auto">
                <img
                  src={BUSINESS.founderImage}
                  alt="Krishna Nikhade — Founder, Swastidigital"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
              </div>

              {/* Content */}
              <div className="p-8 md:p-10 lg:p-12 flex flex-col justify-center gap-6">
                <div>
                  <h2 className="text-h3 text-white mb-1">Krishna Nikhade</h2>
                  <p className="text-xs text-accent font-semibold tracking-widest uppercase">
                    Founder & CEO, Swastidigital
                  </p>
                </div>

                <div className="space-y-4 text-sm text-white/60 leading-relaxed">
                  <p>
                    Swastidigital was established on 11 September 2024 with a clear objective — to deliver strategic, result-driven digital solutions that help brands and leaders build a strong and credible online presence.
                  </p>
                  <p>
                    The foundation of the agency lies in combining strategy, creativity, and precise execution to create measurable digital impact. Every initiative is driven by clarity in communication, consistency in branding, and a focus on long-term growth.
                  </p>
                  <p className="font-semibold text-white/80">
                    Swastidigital is built to grow brands with intention, integrity, and impact.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/60">
                    <span>Swastidigital</span>
                    <span className="w-px h-3 bg-white/20" />
                    <span className="text-accent/70">Est. 11 Sep 2024</span>
                  </span>
                </div>

                {/* Social links */}
                <div className="flex gap-3">
                  <a
                    href={BUSINESS.instagramFounder1}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors"
                    aria-label="Founder's Instagram"
                  >
                    <InstagramIcon size={14} />
                    @iamkrishnanikhade
                  </a>
                  <a
                    href={BUSINESS.youtubeFounder1}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-xs text-white/40 hover:text-white transition-colors"
                    aria-label="Founder's YouTube"
                  >
                    <YoutubeIcon size={14} />
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          className="reveal rounded-2xl p-10 text-center"
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <h2 className="text-h2 text-white mb-4">
            Let's Build Something <span className="text-accent">Together</span>
          </h2>
          <p className="text-body-lg max-w-lg mx-auto mb-8">
            Ready to grow your brand? Start a conversation — no sales pressure, just strategy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-sm"
            >
              Start a Conversation
            </a>
            <Link to="/work" className="btn-outline text-sm group">
              See Our Work
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

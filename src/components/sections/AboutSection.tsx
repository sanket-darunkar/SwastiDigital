import { Link } from "react-router-dom";
import { ArrowUpRight, Calendar, MapPin, TrendingUp } from "lucide-react";
import { BUSINESS, getWhatsAppUrl, WHATSAPP_MESSAGES } from "../../data/business";

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

export default function AboutSection() {
  return (
    <section id="about" className="section-py" aria-labelledby="about-title">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Left: Image ───────────────────────────── */}
          <div className="reveal relative">
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] max-w-md">
              <img
                src="https://raw.githubusercontent.com/sanket-darunkar/SwastidigitalOnline-Old-/main/public/founder.JPG"
                alt="Krishna Nikhade — Founder, Swastidigital"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
              {/* Dark gradient bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              {/* Founder tag overlay */}
              <div className="absolute bottom-5 left-5 right-5">
                <div className="glass-card px-4 py-3">
                  <div className="text-sm font-bold text-white">Krishna Nikhade</div>
                  <div className="text-[11px] text-accent/80 font-medium mt-0.5">
                    Founder & CEO, Swastidigital
                  </div>
                  <a
                    href={BUSINESS.instagramFounder1}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 text-[10px] text-white/40 hover:text-white/70 transition-colors"
                  >
                    <InstagramIcon size={11} />
                    @iamkrishnanikhade
                  </a>
                </div>
              </div>
            </div>

            {/* Est. badge — floating */}
            <div
              className="absolute -top-5 -right-5 w-20 h-20 rounded-full flex flex-col items-center justify-center text-center border border-accent/25"
              style={{ background: "rgba(255,212,0,0.07)" }}
            >
              <div className="text-accent text-xl font-extrabold leading-none">24</div>
              <div className="text-[8px] text-white/35 tracking-widest mt-0.5">FOUNDED</div>
            </div>
          </div>

          {/* ── Right: Content ────────────────────────── */}
          <div className="reveal">
            <div className="text-eyebrow mb-5">About Us</div>
            <h2
              className="text-white font-extrabold leading-tight mb-6"
              id="about-title"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 3rem)" }}
            >
              Building Digital{" "}
              <span className="text-accent">Momentum</span>
              <br />
              With Purpose
            </h2>

            <p className="text-white/55 text-base leading-relaxed mb-5">
              {BUSINESS.description}
            </p>

            <p className="text-white/55 text-base leading-relaxed mb-8">
              From social media and video marketing to brand strategy and performance campaigns — our approach is simple: understand the audience, deliver the right message, and drive consistent growth.
            </p>

            {/* Meta pills */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {[
                { icon: Calendar, text: "Est. 11 September 2024" },
                { icon: MapPin, text: "Nagpur, Maharashtra" },
                { icon: TrendingUp, text: "50+ Projects Delivered" },
              ].map(({ icon: Icon, text }) => (
                <span
                  key={text}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/10 text-xs text-white/50"
                >
                  <Icon size={12} className="text-accent/70 shrink-0" />
                  {text}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/about" className="btn-primary text-xs py-2.5 px-5 group">
                Our Story
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </Link>
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-xs py-2.5 px-5"
              >
                Free Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

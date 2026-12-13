import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { BUSINESS, getWhatsAppUrl, WHATSAPP_MESSAGES } from "../../data/business";

export default function ContactCTA() {
  return (
    <section id="contact-cta" className="section-py" aria-label="Contact Swastidigital">
      <div className="container-site">
        <div
          className="reveal relative rounded-2xl overflow-hidden px-8 py-16 md:px-16 md:py-20 lg:px-24 lg:py-24"
          style={{
            background:
              "radial-gradient(ellipse 100% 160% at 50% 110%, rgba(255,212,0,0.14) 0%, rgba(255,212,0,0.04) 45%, transparent 70%), rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,212,0,0.12)",
          }}
        >
          {/* Background glow */}
          <div
            className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-[500px] h-[200px] rounded-full blur-3xl pointer-events-none"
            style={{ background: "rgba(255,212,0,0.12)" }}
            aria-hidden="true"
          />

          {/* Top rule */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" aria-hidden="true" />

          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <div className="text-eyebrow mb-6">Start a Project</div>

            <h2
              className="text-white font-extrabold leading-tight mb-5"
              style={{ fontSize: "clamp(2.25rem, 5vw, 4.5rem)" }}
            >
              Ready to Grow{" "}
              <span
                className="text-accent"
                style={{ WebkitTextStroke: "0px" }}
              >
                Your Brand?
              </span>
            </h2>

            <p className="text-white/50 text-base leading-relaxed mb-10 max-w-lg mx-auto">
              Whether it's a new campaign, a brand refresh, or performance ads — let's build something that actually works.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <a
                href={getWhatsAppUrl(WHATSAPP_MESSAGES.startProject)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp text-sm w-full sm:w-auto"
              >
                <MessageCircle size={16} />
                Start on WhatsApp
              </a>
              <Link
                to="/contact"
                className="btn-primary text-sm w-full sm:w-auto group"
              >
                Send a Proposal
                <ArrowUpRight
                  size={14}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </Link>
            </div>

            {/* Contact row */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 text-sm text-white/35">
              <a
                href={`tel:${BUSINESS.phoneRaw}`}
                className="flex items-center gap-2 hover:text-white/60 transition-colors"
              >
                <Phone size={13} className="text-accent/50" />
                {BUSINESS.phone}
              </a>
              <span className="hidden sm:block w-px h-3.5 bg-white/15" />
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-2 hover:text-white/60 transition-colors"
              >
                <Mail size={13} className="text-accent/50" />
                {BUSINESS.email}
              </a>
              <span className="hidden sm:block w-px h-3.5 bg-white/15" />
              <span className="flex items-center gap-2">
                <MapPin size={13} className="text-accent/50" />
                Nagpur, India
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


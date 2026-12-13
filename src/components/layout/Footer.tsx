import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { BUSINESS, getWhatsAppUrl, WHATSAPP_MESSAGES } from "../../data/business";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  );
}

function YoutubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
    </svg>
  );
}

const FOOTER_LINKS = {
  navigation: [
    { label: "Home", href: "/" },
    { label: "Our Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    "Social Media Management",
    "Meta & Google Ads",
    "Content Creation",
    "Election Campaign",
    "Website Development",
    "Brand Strategy",
  ],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-dark-100" role="contentinfo">
      {/* Top section */}
      <div className="container-site py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <img
              src={BUSINESS.logo}
              alt={BUSINESS.name}
              className="h-12 w-auto object-contain rounded-lg mb-5"
              loading="lazy"
            />
            <p className="text-sm text-white/50 leading-relaxed mb-6 max-w-xs">
              Helping brands and leaders grow digitally through strategy, content, and performance-driven marketing.
            </p>
            {/* Social */}
            <div className="flex gap-3">
              <a
                href={BUSINESS.instagramAgency}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-white/50 hover:text-white hover:border-white/30 transition"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={BUSINESS.youtubeFounder1}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-white/50 hover:text-white hover:border-white/30 transition"
              >
                <YoutubeIcon size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-eyebrow mb-5">Navigation</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-sm text-white/50 hover:text-white transition-colors flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-eyebrow mb-5">Services</h3>
            <ul className="space-y-3">
              {FOOTER_LINKS.services.map((s) => (
                <li key={s}>
                  <span className="text-sm text-white/50">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-eyebrow mb-5">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`tel:${BUSINESS.phoneRaw}`}
                  className="flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors group"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-full border border-white/15 group-hover:border-accent/50 transition shrink-0">
                    <Phone size={13} />
                  </span>
                  {BUSINESS.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors group"
                >
                  <span className="flex items-center justify-center w-8 h-8 rounded-full border border-white/15 group-hover:border-accent/50 transition shrink-0">
                    <Mail size={13} />
                  </span>
                  <span className="break-all">{BUSINESS.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-white/50">
                <span className="flex items-center justify-center w-8 h-8 rounded-full border border-white/15 shrink-0 mt-0.5">
                  <MapPin size={13} />
                </span>
                Nagpur, Maharashtra, India
              </li>
            </ul>

            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp mt-6 text-xs py-2.5 px-5 w-full justify-center"
            >
              Get Free Consultation
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="container-site py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/35">
            © {new Date().getFullYear()} {BUSINESS.legalName}. All rights reserved.
          </p>
          <p className="text-xs text-white/35">
            Est. {BUSINESS.founded} · Nagpur, India
          </p>
        </div>
      </div>
    </footer>
  );
}

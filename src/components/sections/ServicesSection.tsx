import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Share2, Video, TrendingUp, Flag, Globe, Layers, FileText, Target, ArrowUpRight,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES } from "../../data/services";
import { getWhatsAppUrl } from "../../data/business";

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Share2, Video, TrendingUp, Flag, Globe, Layers, FileText, Target,
};

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".service-card",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.06,
          scrollTrigger: {
            trigger: ".services-grid",
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="section-py relative"
      aria-labelledby="services-title"
    >
      {/* Subtle section accent */}
      <div
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(255,212,0,0.5) 1px, transparent 1px)",
          backgroundSize: "100% 60px",
        }}
        aria-hidden="true"
      />

      <div className="container-site relative">
        {/* Header */}
        <div className="reveal mb-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="text-eyebrow mb-4">What We Offer</div>
              <h2
                className="text-white font-extrabold leading-tight"
                id="services-title"
                style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
              >
                Services Built for{" "}
                <span className="text-accent">Digital Growth</span>
              </h2>
            </div>
            <Link
              to="/services"
              className="btn-outline text-xs py-2.5 px-5 self-start md:self-auto group"
            >
              All Services
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </div>
        </div>

        {/* Grid — 4 columns on large, 2 on medium, 1 on mobile */}
        <div className="services-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon] || Target;
            return (
              <article
                key={service.id}
                className="service-card glass-card flex flex-col gap-4 p-6 group transition-all duration-300 hover:bg-white/[0.06] hover:border-white/15 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className="w-11 h-11 rounded-xl bg-accent/[0.08] border border-accent/15 flex items-center justify-center group-hover:bg-accent/15 transition-colors">
                  <Icon size={19} className="text-accent" />
                </div>

                {/* Text */}
                <div className="flex-1 min-h-0">
                  <h3 className="text-sm font-bold text-white mb-2 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs text-white/45 leading-relaxed line-clamp-3">
                    {service.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {service.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-semibold tracking-wide px-2 py-0.5 rounded-full border border-white/[0.08] text-white/35"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href={getWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent/60 hover:text-accent transition-colors mt-auto"
                  aria-label={`Enquire about ${service.title}`}
                >
                  Enquire
                  <ArrowUpRight size={12} />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

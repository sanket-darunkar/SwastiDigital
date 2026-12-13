import { useEffect } from "react";
import {
  Share2, Video, TrendingUp, Flag, Globe, Layers, FileText, Target, ArrowUpRight,
} from "lucide-react";
import { SERVICES } from "../data/services";
import { getWhatsAppUrl } from "../data/business";
import { useScrollReveal } from "../hooks/useScrollReveal";

const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Share2, Video, TrendingUp, Flag, Globe, Layers, FileText, Target,
};

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discovery & Strategy",
    description: "We analyze your brand, audience, and competition to develop a clear strategic roadmap.",
  },
  {
    num: "02",
    title: "Content Planning",
    description: "A content calendar and creative brief aligned with your goals, platform, and target audience.",
  },
  {
    num: "03",
    title: "Creative Execution",
    description: "High-quality content production — reels, videos, graphics, and copy crafted for performance.",
  },
  {
    num: "04",
    title: "Launch & Distribute",
    description: "Platform-specific publishing with optimal timing, hashtags, and ad targeting for maximum reach.",
  },
  {
    num: "05",
    title: "Track & Optimize",
    description: "Analytics-driven refinements based on real performance data for continuous improvement.",
  },
];

export default function ServicesPage() {
  useScrollReveal(".reveal");

  useEffect(() => {
    document.title = "Services – Swastidigital";
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="pt-32 pb-20">
      <div className="container-site">
        {/* Header */}
        <div className="reveal mb-16">
          <div className="text-eyebrow mb-4">Our Services</div>
          <h1 className="text-h1 text-white mb-5 max-w-2xl">
            Digital Services Built for{" "}
            <span className="text-accent">Real Results</span>
          </h1>
          <p className="text-body-lg max-w-xl">
            End-to-end digital solutions designed to create reach, trust, and sustainable growth for your brand.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-24">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon] || Target;
            return (
              <article
                key={service.id}
                className="reveal glass-card glass-card-hover p-7 md:p-9 flex flex-col gap-5"
              >
                <div className="flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <Icon size={22} className="text-accent" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-white mb-1">{service.title}</h2>
                    <div className="flex flex-wrap gap-1.5">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[9px] font-semibold tracking-wide px-2 py-0.5 rounded-full border border-white/10 text-white/35"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-sm text-white/55 leading-relaxed">
                  {service.description}
                </p>

                <a
                  href={getWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-xs py-2.5 px-5 self-start group"
                >
                  Enquire About This Service
                  <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </article>
            );
          })}
        </div>

        {/* Process Section */}
        <div className="reveal mb-16">
          <div className="text-eyebrow mb-4">Our Process</div>
          <h2 className="text-h2 text-white mb-12">
            How We <span className="text-accent">Work</span>
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 top-6 bottom-6 w-px bg-white/8 hidden md:block" aria-hidden="true" />

            <div className="space-y-8">
              {PROCESS_STEPS.map((step, i) => (
                <div
                  key={step.num}
                  className="reveal flex gap-6 md:gap-10 items-start"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full bg-dark-300 border border-accent/30 flex items-center justify-center">
                      <span className="text-xs font-extrabold text-accent">{step.num}</span>
                    </div>
                  </div>
                  <div className="glass-card p-5 md:p-6 flex-1">
                    <h3 className="text-sm font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-xs text-white/50 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA */}
        <div
          className="reveal rounded-2xl p-10 md:p-14 text-center"
          style={{
            background: "radial-gradient(ellipse 100% 100% at 50% 100%, rgba(255,212,0,0.1) 0%, transparent 70%), rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,212,0,0.12)",
          }}
        >
          <h2 className="text-h2 text-white mb-5">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-body-lg max-w-lg mx-auto mb-8">
            Get a free consultation. We'll analyze your brand and recommend the right strategy.
          </p>
          <a
            href={getWhatsAppUrl(`Hi Swastidigital, I'd like a free consultation to understand which services are right for my brand.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary text-sm"
          >
            Get Free Consultation
          </a>
        </div>
      </div>
    </main>
  );
}

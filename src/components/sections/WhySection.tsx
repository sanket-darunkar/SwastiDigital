import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    num: "01",
    title: "Strategy-First Approach",
    description:
      "Every campaign begins with deep research, planning, and clear measurable objectives aligned to your business goals.",
  },
  {
    num: "02",
    title: "Purpose-Driven Content",
    description:
      "Content crafted to engage, connect, and communicate brand value. Not just aesthetics — content that converts.",
  },
  {
    num: "03",
    title: "Audience-Focused Execution",
    description:
      "Deep understanding of digital behavior, regional markets, and consumer psychology across Indian platforms.",
  },
  {
    num: "04",
    title: "Creative Backed by Data",
    description:
      "Creativity supported by insights, analytics, and performance tracking — so every decision moves the needle.",
  },
  {
    num: "05",
    title: "Result-Oriented Marketing",
    description:
      "Focused on growth, conversions, and long-term brand value. We measure real impact, not vanity metrics.",
  },
  {
    num: "06",
    title: "Consistent Brand Experience",
    description:
      "Unified messaging across all platforms for stronger recall, credibility, and audience trust.",
  },
];

export default function WhySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".reason-card",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power3.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: ".reasons-grid",
            start: "top 78%",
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
      id="why"
      className="section-py"
      aria-labelledby="why-title"
    >
      <div className="container-site">
        {/* Header */}
        <div className="reveal mb-14 max-w-2xl">
          <div className="text-eyebrow mb-4">Why Swastidigital</div>
          <h2 className="text-h2 text-white" id="why-title">
            More Than an Agency —{" "}
            <span className="text-accent">Your Growth Partner</span>
          </h2>
          <p className="text-body-lg mt-5">
            We go beyond delivering services. We create meaningful digital impact that lasts.
          </p>
        </div>

        {/* Grid */}
        <div className="reasons-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REASONS.map((reason) => (
            <div
              key={reason.num}
              className="reason-card glass-card glass-card-hover p-7 flex flex-col gap-4"
            >
              <span className="text-eyebrow text-white/20 font-extrabold text-base">
                {reason.num}
              </span>
              <h3 className="text-sm font-bold text-white leading-snug">
                {reason.title}
              </h3>
              <p className="text-xs text-white/50 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

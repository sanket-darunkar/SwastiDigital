import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import gsap from "gsap";
import { getWhatsAppUrl, WHATSAPP_MESSAGES } from "../../data/business";

// YouTube video ID — client's own showreel
const VIDEO_ID = "9Aly3W_pV38";
// Play from 0 and loop back at 24 seconds
const START_SECONDS = 0;
const LOOP_END_SECONDS = 24;

const SERVICES_TICKER = [
  "Social Media Management",
  "Meta & Google Ads",
  "Content Creation",
  "Election Campaigns",
  "Brand Strategy",
  "Website Development",
];

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const tickerIdx = useRef(0);
  const tickerRef = useRef<HTMLSpanElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  /* ── detect mobile (no autoplay on mobile browsers) ───── */
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    setIsMobile(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* ── video ready fade-in ───────────────────────────────── */
  useEffect(() => {
    // Reveal the iframe after a short delay to prevent flash
    const t = setTimeout(() => setVideoReady(true), 1200);
    return () => clearTimeout(t);
  }, []);

  /* ── YouTube postMessage mute/unmute ───────────────────── */
  const toggleMute = () => {
    const iframe = iframeRef.current;
    if (!iframe?.contentWindow) return;
    if (isMuted) {
      iframe.contentWindow.postMessage('{"event":"command","func":"unMute","args":""}', "*");
    } else {
      iframe.contentWindow.postMessage('{"event":"command","func":"mute","args":""}', "*");
    }
    setIsMuted((prev) => !prev);
  };

  /* ── Loop: seek back to 0 when playback hits LOOP_END_SECONDS ── */
  useEffect(() => {
    if (isMobile) return;

    // Poll the iframe via postMessage — YouTube IFrame API sends back
    // getCurrentTime responses when we request them.
    // We use a setInterval to request the current time every 500ms,
    // then listen for the response and seek back if time >= LOOP_END_SECONDS.

    let intervalId: ReturnType<typeof setInterval>;

    const onMessage = (e: MessageEvent) => {
      if (typeof e.data !== "string") return;
      try {
        const data = JSON.parse(e.data);
        // YouTube sends: { event: "infoDelivery", info: { currentTime: number } }
        if (data?.event === "infoDelivery" && typeof data?.info?.currentTime === "number") {
          if (data.info.currentTime >= LOOP_END_SECONDS) {
            iframeRef.current?.contentWindow?.postMessage(
              `{"event":"command","func":"seekTo","args":[${START_SECONDS}, true]}`,
              "*"
            );
          }
        }
      } catch {
        // non-JSON messages — ignore
      }
    };

    window.addEventListener("message", onMessage);

    // Every 400ms, ask the player for its current time
    intervalId = setInterval(() => {
      iframeRef.current?.contentWindow?.postMessage(
        '{"event":"listening"}',
        "*"
      );
      iframeRef.current?.contentWindow?.postMessage(
        '{"event":"command","func":"getCurrentTime","args":""}',
        "*"
      );
    }, 400);

    return () => {
      window.removeEventListener("message", onMessage);
      clearInterval(intervalId);
    };
  }, [isMobile]);

  /* ── entrance animations ───────────────────────────────── */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap
        .timeline({ delay: 0.5 }) // slight delay so video has time to start
        .fromTo(".h-eyebrow",  { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" })
        .fromTo(".h-line-1",   { opacity: 0, y: 36, skewY: 1.5 }, { opacity: 1, y: 0, skewY: 0, duration: 0.9,  ease: "power3.out" }, "-=0.3")
        .fromTo(".h-line-2",   { opacity: 0, y: 36, skewY: 1.5 }, { opacity: 1, y: 0, skewY: 0, duration: 0.9,  ease: "power3.out" }, "-=0.68")
        .fromTo(".h-line-3",   { opacity: 0, y: 36, skewY: 1.5 }, { opacity: 1, y: 0, skewY: 0, duration: 0.9,  ease: "power3.out" }, "-=0.68")
        .fromTo(".h-sub",      { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }, "-=0.42")
        .fromTo(".h-cta",      { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6,  ease: "power3.out", stagger: 0.09 }, "-=0.42")
        .fromTo(".h-stat",     { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", stagger: 0.07 }, "-=0.25");
    }, heroRef);

    return () => ctx.revert();
  }, []);

  /* ── service ticker ────────────────────────────────────── */
  useEffect(() => {
    const el = tickerRef.current;
    if (!el) return;

    let alive = true;
    (async () => {
      while (alive) {
        await new Promise((r) => setTimeout(r, 2800));
        if (!alive || !el) break;

        el.style.transition = "opacity 0.28s ease, transform 0.28s ease";
        el.style.opacity = "0";
        el.style.transform = "translateY(-8px)";

        await new Promise((r) => setTimeout(r, 300));
        if (!alive) break;

        tickerIdx.current = (tickerIdx.current + 1) % SERVICES_TICKER.length;
        el.textContent = SERVICES_TICKER[tickerIdx.current];
        el.style.transform = "translateY(8px)";
        await new Promise((r) => setTimeout(r, 20));
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }
    })();

    return () => { alive = false; };
  }, []);

  /* ── YouTube embed URL ─────────────────────────────────── */
  // enablejsapi=1 allows postMessage mute/unmute + time polling
  const embedSrc = [
    `https://www.youtube-nocookie.com/embed/${VIDEO_ID}`,
    `?autoplay=1`,
    `&mute=1`,
    `&controls=0`,
    `&loop=1`,
    `&playlist=${VIDEO_ID}`,
    `&start=${START_SECONDS}`,
    `&end=${LOOP_END_SECONDS}`,
    `&playsinline=1`,
    `&rel=0`,
    `&modestbranding=1`,
    `&iv_load_policy=3`,
    `&disablekb=1`,
    `&fs=0`,
    `&enablejsapi=1`,
    `&origin=${encodeURIComponent(typeof window !== "undefined" ? window.location.origin : "")}`,
  ].join("");

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-label="Hero — Swastidigital Digital Marketing Agency"
    >
      {/* ════════════════════════════════════════════════
          BACKGROUND — YouTube iframe (desktop) / gradient fallback (mobile)
      ════════════════════════════════════════════════ */}
      <div className="absolute inset-0 z-0" aria-hidden="true">

        {/* Always-visible dark base so the page never flashes white */}
        <div className="absolute inset-0 bg-[#060606]" />

        {/* YouTube iframe — desktop only, hidden on mobile */}
        {!isMobile && (
          <div
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: videoReady ? 1 : 0 }}
          >
            {/*
              The iframe is scaled up beyond 100% to avoid the black bars
              YouTube adds on certain aspect ratios. We over-size it and
              center it so the video always fills the viewport edge-to-edge.
            */}
            <div
              className="absolute"
              style={{
                /* Centre the oversized iframe */
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                /* Minimum 16:9, but scaled to cover any viewport */
                width: "max(100vw, 177.78vh)",   /* 177.78vh = 100vh × (16/9) */
                height: "max(56.25vw, 100vh)",    /* 56.25vw = 100vw × (9/16) */
                pointerEvents: "none",
              }}
            >
              <iframe
                ref={iframeRef}
                src={embedSrc}
                title="Swastidigital Showreel"
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                sandbox="allow-scripts allow-same-origin"
                loading="eager"
                style={{ border: "none", pointerEvents: "none" }}
              />
            </div>
          </div>
        )}

        {/* Mobile fallback: static accent gradient (iframe can't autoplay on mobile) */}
        {isMobile && (
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 100% 80% at 50% 0%, rgba(255,212,0,0.09) 0%, transparent 65%), #060606",
            }}
          />
        )}

        {/* ── Multi-layer overlay — cinematic + readable ───── */}
        {/* Top vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(6,6,6,0.6) 0%, rgba(6,6,6,0.1) 30%, rgba(6,6,6,0.1) 60%, rgba(6,6,6,0.75) 85%, rgba(6,6,6,1) 100%)",
          }}
        />
        {/* Left-side darkening so left-aligned text is always legible */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(6,6,6,0.75) 0%, rgba(6,6,6,0.3) 50%, rgba(6,6,6,0.05) 100%)",
          }}
        />
        {/* Global tint so the video never overpowers the text */}
        <div className="absolute inset-0 bg-black/30" />

        {/* Subtle accent glow bottom-left behind CTAs */}
        <div
          className="absolute bottom-0 left-0 w-[600px] h-[300px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: "rgba(255,212,0,0.05)" }}
        />
      </div>

      {/* ════════════════════════════════════════════════
          CONTENT
      ════════════════════════════════════════════════ */}
      <div className="container-site relative z-10 pt-28 pb-12">
        <div className="max-w-5xl">

          {/* Eyebrow pill */}
          <div className="h-eyebrow flex items-center gap-3 mb-9">
            <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-accent/30 bg-black/40 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-accent/90">
                Digital Marketing Agency · Nagpur
              </span>
            </span>
          </div>

          {/* Headline */}
          <div className="mb-8">
            <h1 className="text-left">
              <span
                className="h-line-1 block text-white leading-[0.92] tracking-[-0.03em] font-extrabold drop-shadow-[0_2px_24px_rgba(0,0,0,0.6)]"
                style={{ fontSize: "clamp(3.25rem, 8vw, 7.5rem)" }}
              >
                Strategy.
              </span>
              <span
                className="h-line-2 block text-accent leading-[0.92] tracking-[-0.03em] font-extrabold drop-shadow-[0_2px_24px_rgba(0,0,0,0.5)]"
                style={{ fontSize: "clamp(3.25rem, 8vw, 7.5rem)" }}
              >
                Content.
              </span>
              <span
                className="h-line-3 block leading-[0.92] tracking-[-0.03em] font-extrabold"
                style={{
                  fontSize: "clamp(3.25rem, 8vw, 7.5rem)",
                  WebkitTextStroke: "1.5px rgba(255,255,255,0.4)",
                  color: "transparent",
                  textShadow: "0 2px 32px rgba(0,0,0,0.4)",
                }}
              >
                Growth.
              </span>
            </h1>
          </div>

          {/* Sub + ticker */}
          <div className="h-sub flex flex-col md:flex-row md:items-center gap-4 mb-10 max-w-2xl">
            <p className="text-white/70 text-base md:text-lg leading-relaxed font-normal max-w-xs drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]">
              We help brands grow digitally through smart planning and powerful storytelling.
            </p>
            <div className="hidden md:block w-px h-10 bg-white/20 shrink-0" />
            <div className="text-sm text-white/50 font-medium drop-shadow-[0_1px_8px_rgba(0,0,0,0.8)]">
              Currently offering:{" "}
              <span
                ref={tickerRef}
                className="text-accent font-semibold inline-block"
                style={{ transition: "opacity 0.28s ease, transform 0.28s ease" }}
              >
                {SERVICES_TICKER[0]}
              </span>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-16">
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.startProject)}
              target="_blank"
              rel="noopener noreferrer"
              className="h-cta btn-primary text-sm"
            >
              Start a Project
              <ArrowUpRight size={16} />
            </a>
            <Link to="/work" className="h-cta btn-outline text-sm">
              Explore Our Work
            </Link>
            <a
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.consultation)}
              target="_blank"
              rel="noopener noreferrer"
              className="h-cta btn-whatsapp text-sm"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Free Consultation
            </a>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { value: "50+",      label: "Projects" },
              { value: "2.5M+",   label: "Views Generated" },
              { value: "Sep 2024", label: "Founded" },
              { value: "8+",       label: "Services" },
            ].map((s) => (
              <div
                key={s.label}
                className="h-stat glass-card p-4 md:p-5 bg-black/40 backdrop-blur-md border-white/10"
              >
                <div
                  className="font-extrabold text-accent mb-0.5"
                  style={{ fontSize: "clamp(1.2rem, 2.5vw, 1.65rem)" }}
                >
                  {s.value}
                </div>
                <div className="text-[11px] text-white/45 font-medium tracking-wide">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════
          BOTTOM BAR — scroll cue + mute toggle
      ════════════════════════════════════════════════ */}
      <div className="absolute bottom-0 inset-x-0 z-10 flex items-end justify-between px-6 md:px-10 pb-6">

        {/* Scroll indicator */}
        <div className="flex flex-col items-center gap-1.5 text-white/25">
          <span className="text-[9px] tracking-[0.25em] uppercase font-semibold">Scroll</span>
          <span className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent" />
          <ArrowDown size={11} className="animate-bounce" />
        </div>

        {/* ── Sound toggle — big, visible, always shown on desktop ── */}
        {!isMobile && (
          <button
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
            className="group relative flex items-center gap-3 px-5 py-3 rounded-full border-2 border-white/30 bg-black/60 backdrop-blur-md text-white hover:border-accent hover:bg-black/80 transition-all duration-200"
          >
            {/* Pulsing ring when unmuted */}
            {!isMuted && (
              <span className="absolute inset-0 rounded-full border-2 border-accent animate-ping opacity-40 pointer-events-none" />
            )}

            {/* Icon */}
            <span className="flex items-center justify-center w-7 h-7 rounded-full bg-white/10 group-hover:bg-accent/20 transition-colors">
              {isMuted
                ? <VolumeX size={16} className="text-white/70 group-hover:text-white" />
                : <Volume2 size={16} className="text-accent" />
              }
            </span>

            {/* Label */}
            <span className="text-sm font-semibold tracking-wide">
              {isMuted ? "Sound Off" : "Sound On"}
            </span>

            {/* Status dot */}
            <span className={`w-2 h-2 rounded-full ${isMuted ? "bg-white/30" : "bg-accent"}`} />
          </button>
        )}
      </div>
    </section>
  );
}

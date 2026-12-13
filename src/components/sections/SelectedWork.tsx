import { useRef, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Play, ExternalLink } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  getFeaturedProjects,
  getYouTubeId,
  getYouTubeThumbnail,
  type PortfolioItem,
} from "../../data/portfolio";

gsap.registerPlugin(ScrollTrigger);

function isYouTubeUrl(url: string) {
  return url.includes("youtube.com") || url.includes("youtu.be");
}

/* ── YouTube short modal ─────────────────────────────────── */
function VideoModal({
  ytId,
  title,
  onClose,
}: {
  ytId: string;
  title: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xs sm:max-w-sm aspect-[9/16]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white/60 hover:text-white text-xs font-semibold tracking-widest uppercase"
          aria-label="Close video"
        >
          Close ✕
        </button>
        <iframe
          src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&playsinline=1`}
          title={title}
          className="w-full h-full rounded-2xl"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  );
}

/* ── Reel thumbnail ──────────────────────────────────────── */
function ReelThumb({
  url,
  title,
  onPlay,
}: {
  url: string;
  title: string;
  onPlay: (ytId: string) => void;
}) {
  const ytId = getYouTubeId(url);
  const thumb = ytId ? getYouTubeThumbnail(url) : "";
  if (!ytId) return null;

  return (
    <div
      className="reel-card cursor-pointer group"
      onClick={() => onPlay(ytId)}
      role="button"
      tabIndex={0}
      aria-label={`Play video: ${title}`}
      onKeyDown={(e) => e.key === "Enter" && onPlay(ytId)}
    >
      {thumb && (
        <img
          src={thumb}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="w-11 h-11 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-accent/20">
          <Play size={16} className="text-black ml-0.5" fill="currentColor" />
        </div>
      </div>
    </div>
  );
}

/* ── Single project card ─────────────────────────────────── */
function ProjectCard({
  project,
  index,
}: {
  project: PortfolioItem;
  index: number;
}) {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const isEven = index % 2 === 0;

  const heroImg = project.assets.images?.[0] || project.assets.logo;
  const videos = (project.assets.videos || []).filter(isYouTubeUrl).slice(0, 4);
  const extraImages = (project.assets.images || []).slice(1, 4);

  return (
    <>
      <article
        className={`project-card grid gap-8 md:gap-14 md:grid-cols-2 items-start ${
          !isEven ? "md:[&>*:first-child]:order-2" : ""
        }`}
      >
        {/* ── Media side ──── */}
        <div className="flex flex-col gap-4">
          {heroImg && (
            <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-dark-200">
              <img
                src={heroImg}
                alt={project.clientName}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                loading="lazy"
              />
              {/* Category badge */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                {project.category.slice(0, 1).map((c) => (
                  <span
                    key={c}
                    className="text-[10px] font-bold tracking-widest uppercase px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm text-white/80 border border-white/15"
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Video reels grid */}
          {videos.length > 0 && (
            <div
              className={`grid gap-3 ${
                videos.length === 1
                  ? "grid-cols-1 max-w-[160px]"
                  : videos.length === 2
                  ? "grid-cols-2"
                  : "grid-cols-2 sm:grid-cols-4"
              }`}
            >
              {videos.map((v, i) => (
                <ReelThumb
                  key={i}
                  url={v}
                  title={`${project.clientName} – Reel ${i + 1}`}
                  onPlay={setActiveVideo}
                />
              ))}
            </div>
          )}

          {/* Extra images (when no videos) */}
          {videos.length === 0 && extraImages.length > 0 && (
            <div
              className={`grid gap-3 ${
                extraImages.length === 1 ? "grid-cols-1" : "grid-cols-2"
              }`}
            >
              {extraImages.slice(0, 2).map((src, i) => (
                <div key={i} className="rounded-xl overflow-hidden aspect-[4/3]">
                  <img
                    src={src}
                    alt={`${project.clientName} ${i + 2}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Info side ──── */}
        <div className="flex flex-col gap-5 py-2 md:py-6">
          {/* Number */}
          <span className="text-[80px] font-extrabold leading-none text-white/[0.04] select-none">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="text-eyebrow -mt-10">Featured Work</div>

          <h3
            className="text-white font-extrabold leading-tight"
            style={{ fontSize: "clamp(1.4rem, 2.5vw, 2rem)" }}
          >
            {project.clientName}
          </h3>

          <p className="text-sm text-white/50 leading-relaxed max-w-sm">
            {project.description.slice(0, 200)}
            {project.description.length > 200 ? "…" : ""}
          </p>

          {/* Stats */}
          {project.stats && (
            <div className="grid grid-cols-3 gap-2.5">
              {project.stats.map((s) => (
                <div
                  key={s.label}
                  className="glass-card p-3.5 text-center"
                >
                  <div className="text-base font-extrabold text-accent leading-none mb-1">
                    {s.value}
                  </div>
                  <div className="text-[9px] text-white/35 font-medium tracking-wide">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Results */}
          {project.results && (
            <ul className="space-y-2.5">
              {project.results.slice(0, 3).map((r) => (
                <li key={r} className="flex items-start gap-3 text-sm text-white/50">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  {r}
                </li>
              ))}
            </ul>
          )}

          <Link
            to="/work"
            className="btn-primary text-xs py-2.5 px-5 self-start group mt-2"
          >
            View Full Work
            <ArrowUpRight
              size={14}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </Link>
        </div>
      </article>

      {activeVideo && (
        <VideoModal
          ytId={activeVideo}
          title={project.clientName}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </>
  );
}

/* ── Section ─────────────────────────────────────────────── */
export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const featured = getFeaturedProjects().slice(0, 3);

  useEffect(() => {
    if (!sectionRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".project-card",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ".work-grid",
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
      id="work"
      className="section-py"
      aria-labelledby="work-title"
    >
      <div className="container-site">
        {/* Header */}
        <div className="reveal mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="text-eyebrow mb-4">Selected Work</div>
            <h2
              className="text-white font-extrabold leading-tight"
              id="work-title"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              Work That{" "}
              <span className="text-accent">Gets Results</span>
            </h2>
          </div>
          <Link
            to="/work"
            className="btn-outline text-xs py-2.5 px-5 self-start md:self-auto group"
          >
            View All Projects
            <ExternalLink size={13} />
          </Link>
        </div>

        {/* Projects */}
        <div className="work-grid space-y-24 md:space-y-32">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

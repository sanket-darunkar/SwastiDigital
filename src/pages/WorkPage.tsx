import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { PORTFOLIO_ITEMS, getYouTubeId, getYouTubeThumbnail } from "../data/portfolio";
import { useScrollReveal } from "../hooks/useScrollReveal";

function isYouTube(url: string) {
  return url.includes("youtube.com") || url.includes("youtu.be");
}

function VideoModal({ url, title, onClose }: { url: string; title: string; onClose: () => void }) {
  const ytId = getYouTubeId(url);
  if (!ytId) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm md:max-w-md aspect-[9/16]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-10 right-0 text-white/70 hover:text-white text-sm font-semibold"
          aria-label="Close video"
        >
          Close ✕
        </button>
        <iframe
          src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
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

const ALL_CATEGORIES = [
  "All",
  "Political Campaign",
  "Social Media",
  "Event",
  "Branding",
  "Video Production",
];

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeVideo, setActiveVideo] = useState<{ url: string; title: string } | null>(null);

  useScrollReveal(".reveal");

  useEffect(() => {
    document.title = "Our Work – Swastidigital";
    window.scrollTo(0, 0);
  }, []);

  const filtered =
    activeCategory === "All"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((p) =>
          p.category.some((c) =>
            c.toLowerCase().includes(activeCategory.toLowerCase())
          )
        );

  return (
    <>
      <main className="pt-32 pb-20">
        <div className="container-site">
          {/* Header */}
          <div className="reveal mb-12">
            <div className="text-eyebrow mb-4">Portfolio</div>
            <h1 className="text-h1 text-white mb-5">
              Our Work & <span className="text-accent">Results</span>
            </h1>
            <p className="text-body-lg max-w-xl">
              Every project is backed by strategy, executed with precision, and measured by real impact.
            </p>
          </div>

          {/* Category filter */}
          <div className="reveal flex flex-wrap gap-2 mb-12">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-semibold px-4 py-2 rounded-full border transition-all ${
                  activeCategory === cat
                    ? "bg-accent text-black border-accent"
                    : "border-white/15 text-white/50 hover:border-white/30 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects */}
          <div className="space-y-20">
            {filtered.map((project) => {
              const heroImg = project.assets.images?.[0] || project.assets.logo;
              const videos = (project.assets.videos || []).filter(isYouTube);
              const extraImages = (project.assets.images || []).slice(1);

              return (
                <article key={project.id} className="reveal border-t border-white/8 pt-10">
                  <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
                    {/* Media */}
                    <div>
                      {heroImg && (
                        <div className="rounded-2xl overflow-hidden aspect-[16/9] mb-4">
                          <img
                            src={heroImg}
                            alt={project.clientName}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                      )}

                      {/* Video reels */}
                      {videos.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                          {videos.slice(0, 4).map((v, i) => {
                            const thumb = getYouTubeThumbnail(v);
                            return (
                              <div
                                key={i}
                                className="reel-card cursor-pointer group"
                                onClick={() =>
                                  setActiveVideo({ url: v, title: project.clientName })
                                }
                                role="button"
                                tabIndex={0}
                                aria-label={`Play video ${i + 1} for ${project.clientName}`}
                                onKeyDown={(e) =>
                                  e.key === "Enter" &&
                                  setActiveVideo({ url: v, title: project.clientName })
                                }
                              >
                                <img
                                  src={thumb}
                                  alt={`Video ${i + 1}`}
                                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                  loading="lazy"
                                />
                                <div className="absolute inset-0 flex items-center justify-center z-10">
                                  <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                                    <Play size={14} className="text-black ml-0.5" fill="currentColor" />
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Extra images grid */}
                      {extraImages.length > 0 && videos.length === 0 && (
                        <div className={`grid gap-3 mt-4 ${extraImages.length === 1 ? "grid-cols-1" : "grid-cols-2 sm:grid-cols-3"}`}>
                          {extraImages.slice(0, 3).map((src, i) => (
                            <div key={i} className="rounded-xl overflow-hidden aspect-[4/3]">
                              <img
                                src={src}
                                alt={`${project.clientName} work ${i + 2}`}
                                className="w-full h-full object-cover"
                                loading="lazy"
                              />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="glass-card p-6 md:p-8 flex flex-col gap-5">
                      <div>
                        <div className="text-eyebrow mb-3">Client Project</div>
                        <h2 className="text-h3 text-white mb-3">{project.clientName}</h2>
                        <div className="flex flex-wrap gap-1.5 mb-4">
                          {project.category.map((c) => (
                            <span
                              key={c}
                              className="text-[10px] font-semibold tracking-wide px-2.5 py-1 rounded-full border border-white/10 text-white/50"
                            >
                              {c}
                            </span>
                          ))}
                        </div>
                        <p className="text-xs text-white/55 leading-relaxed">
                          {project.description.slice(0, 220)}
                          {project.description.length > 220 ? "…" : ""}
                        </p>
                      </div>

                      {project.stats && (
                        <div className="grid grid-cols-3 gap-2">
                          {project.stats.map((s) => (
                            <div key={s.label} className="bg-white/4 rounded-xl p-3 text-center border border-white/8">
                              <div className="text-sm font-extrabold text-accent">{s.value}</div>
                              <div className="text-[9px] text-white/35 mt-1">{s.label}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      {project.results && (
                        <div>
                          <div className="text-[10px] text-white/40 font-semibold tracking-widest uppercase mb-3">
                            Results
                          </div>
                          <ul className="space-y-2">
                            {project.results.map((r) => (
                              <li key={r} className="flex items-start gap-2 text-xs text-white/55">
                                <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                                {r}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {project.appreciation && (
                        <blockquote className="border-l-2 border-accent/40 pl-4 text-xs text-white/40 italic">
                          {project.appreciation.slice(0, 160)}…
                        </blockquote>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </main>

      {activeVideo && (
        <VideoModal
          url={activeVideo.url}
          title={activeVideo.title}
          onClose={() => setActiveVideo(null)}
        />
      )}
    </>
  );
}

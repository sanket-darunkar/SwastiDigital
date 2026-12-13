import { useState } from "react";
import { Play, ExternalLink } from "lucide-react";
import { BUSINESS } from "../../data/business";
import { getYouTubeThumbnail, getYouTubeId } from "../../data/portfolio";

const FEATURED_REELS = [
  {
    url: "https://youtube.com/shorts/xGOe9VjQ104",
    label: "Mukesh Jiwtode – Election Campaign",
    views: "500K+",
  },
  {
    url: "https://youtube.com/shorts/NYPhYYfuE84",
    label: "Personal Branding – Viral Reel",
    views: "300K+",
  },
  {
    url: "https://youtube.com/shorts/nGQg7hryoDQ",
    label: "DCM Eknath Shinde Campaign",
    views: "200K+",
  },
  {
    url: "https://youtube.com/shorts/OHSTifNESIk",
    label: "Babulal Ice Cream – Brand Reel",
    views: "150K+",
  },
  {
    url: "https://youtube.com/shorts/K6PoMpYhJJw",
    label: "Ashwamedh PCE Event",
    views: "100K+",
  },
  {
    url: "https://youtube.com/shorts/AU0FaGPmZR0",
    label: "Prakash Giratkar Campaign",
    views: "80K+",
  },
];

interface ReelCardProps {
  reel: (typeof FEATURED_REELS)[0];
}

function ReelCard({ reel }: ReelCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ytId = getYouTubeId(reel.url);
  const thumb = getYouTubeThumbnail(reel.url);

  if (!ytId) return null;

  return (
    <>
      <div
        className="reel-card cursor-pointer group flex-shrink-0 w-[160px] md:w-[180px]"
        onClick={() => setIsOpen(true)}
        role="button"
        aria-label={`Watch: ${reel.label}`}
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && setIsOpen(true)}
      >
        <img
          src={thumb}
          alt={reel.label}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* Play */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="w-11 h-11 rounded-full bg-accent/90 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Play size={16} className="text-black ml-0.5" fill="currentColor" />
          </div>
        </div>

        {/* Meta */}
        <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
          <p className="text-[10px] font-semibold text-white/90 line-clamp-2 leading-tight">
            {reel.label}
          </p>
          <p className="text-[9px] text-accent mt-1">{reel.views} views</p>
        </div>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative w-full max-w-sm aspect-[9/16]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute -top-10 right-0 text-white/70 hover:text-white text-sm font-semibold"
              aria-label="Close video"
            >
              Close ✕
            </button>
            <iframe
              src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0`}
              title={reel.label}
              className="w-full h-full rounded-2xl"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>
      )}
    </>
  );
}

export default function ReelsSection() {
  return (
    <section
      id="reels"
      className="section-py overflow-hidden"
      aria-labelledby="reels-title"
    >
      <div className="container-site mb-10">
        <div className="reveal flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <div className="text-eyebrow mb-4">Instagram & YouTube</div>
            <h2 className="text-h2 text-white" id="reels-title">
              Reels That{" "}
              <span className="text-accent">Move People</span>
            </h2>
            <p className="text-body-lg mt-4 max-w-md">
              Short-form content engineered for virality. 2.5M+ organic views and counting.
            </p>
          </div>
          <a
            href={BUSINESS.youtubeFounder1}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-xs py-2.5 px-5 self-start md:self-auto group"
          >
            View YouTube Channel
            <ExternalLink size={13} />
          </a>
        </div>
      </div>

      {/* Horizontal scroll reels */}
      <div className="pl-[max(1.25rem,calc((100vw-1320px)/2+1.25rem))]">
        <div
          className="flex gap-4 pb-4 overflow-x-auto snap-x snap-mandatory"
          style={{ scrollbarWidth: "none" }}
        >
          {FEATURED_REELS.map((reel, i) => (
            <div key={i} className="snap-start shrink-0">
              <ReelCard reel={reel} />
            </div>
          ))}
        </div>
      </div>

      {/* Instagram CTA */}
      <div className="container-site mt-8">
        <div className="reveal flex flex-col sm:flex-row gap-4 items-center justify-center">
          <a
            href={BUSINESS.instagramAgency}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline text-xs py-2.5 px-5 group"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            Follow on Instagram
          </a>
          <a
            href={BUSINESS.instagramFounder1}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/40 hover:text-white/70 transition-colors"
          >
            @iamkrishnanikhade
          </a>
        </div>
      </div>
    </section>
  );
}

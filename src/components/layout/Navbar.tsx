/**
 * Swastidigital — Premium Navbar
 *
 * Layout: 3-column CSS Grid  [logo | links | cta]
 * Logo:   HTML text mark  "swasti" (white) + "digital." (yellow)
 *         + "DIGITAL MARKETING AGENCY" subtitle
 *         The PNG is black-on-transparent — invisible on dark —
 *         so we render the brand in HTML to match the reference.
 * Links:  Title-case, 14px, weight 500, off-white, yellow on active
 * CTA:    "Let's Talk ↗" — yellow pill, black text, 14px border-radius
 * Scroll: navbar height shrinks, bg darkens, smooth transition
 * Mobile: compact bar + full-screen drawer with stagger animation
 */

import { useState, useEffect, useCallback, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import gsap from "gsap";
import { BUSINESS, getWhatsAppUrl, WHATSAPP_MESSAGES } from "../../data/business";

/* ── data ───────────────────────────────────────────────── */
const NAV_LINKS = [
  { label: "Home",     href: "/" },
  { label: "Work",     href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About",    href: "/about" },
  { label: "Contact",  href: "/contact" },
];

/* ── Brand mark (HTML — avoids black-on-transparent PNG) ── */
function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
      <div style={{
        display: "flex",
        alignItems: "baseline",
        gap: "0px",
        lineHeight: 1,
      }}>
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: compact ? "17px" : "20px",
          fontWeight: 800,
          color: "#ffffff",
          letterSpacing: "-0.02em",
        }}>
          swasti
        </span>
        <span style={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontSize: compact ? "17px" : "20px",
          fontWeight: 800,
          color: "#ffd400",
          letterSpacing: "-0.02em",
        }}>
          digital.
        </span>
      </div>
      <span style={{
        fontSize: compact ? "7px" : "8px",
        fontWeight: 600,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: "rgba(255,255,255,0.35)",
        lineHeight: 1,
      }}>
        Digital Marketing Agency
      </span>
    </div>
  );
}

/* ── ArrowUpRight icon ──────────────────────────────────── */
function ArrowIcon() {
  return (
    <svg
      width="13" height="13" viewBox="0 0 13 13"
      fill="none" aria-hidden="true" style={{ flexShrink: 0 }}
    >
      <path
        d="M2 11L11 2M11 2H4.5M11 2V8.5"
        stroke="currentColor" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  );
}

/* ── WhatsApp icon ──────────────────────────────────────── */
function WAIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 24 24"
      fill="currentColor" aria-hidden="true" style={{ flexShrink: 0 }}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   NAVBAR
═══════════════════════════════════════════════════════════ */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen,   setIsOpen]   = useState(false);
  const location   = useLocation();
  const drawerRef  = useRef<HTMLDivElement>(null);
  const prevY      = useRef(0);
  const [hideBar,  setHideBar]  = useState(false);

  /* scroll ------------------------------------------------ */
  useEffect(() => {
    const fn = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (!isOpen) setHideBar(y > prevY.current && y > 350);
      prevY.current = y;
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, [isOpen]);

  /* route change ------------------------------------------ */
  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  /* Escape ------------------------------------------------- */
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === "Escape") setIsOpen(false); };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  /* scroll lock ------------------------------------------- */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  /* mobile drawer GSAP ------------------------------------ */
  useEffect(() => {
    const el = drawerRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (isOpen) {
      gsap.set(el, { display: "flex" });
      if (!reduced) {
        gsap.fromTo(el,
          { opacity: 0, y: -12, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: "power3.out" }
        );
        gsap.fromTo(".nd-link",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.32, ease: "power3.out", stagger: 0.055, delay: 0.07 }
        );
        gsap.fromTo(".nd-bottom",
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.26, ease: "power2.out", delay: 0.33 }
        );
      } else {
        gsap.set(el, { opacity: 1, y: 0, scale: 1 });
        gsap.set(".nd-link, .nd-bottom", { opacity: 1, y: 0 });
      }
    } else {
      if (!reduced) {
        gsap.to(el, {
          opacity: 0, y: -8, scale: 0.98,
          duration: 0.2, ease: "power2.in",
          onComplete: () => gsap.set(el, { display: "none" }),
        });
      } else {
        gsap.set(el, { display: "none" });
      }
    }
  }, [isOpen]);

  const isActive = useCallback(
    (href: string) =>
      href === "/" ? location.pathname === "/" : location.pathname.startsWith(href),
    [location.pathname]
  );

  /* ── computed bar styles ─────────────────────────────── */
  const barBg     = scrolled ? "rgba(13,13,13,0.97)" : "rgba(13,13,13,0.72)";
  const barShadow = scrolled ? "0 2px 24px rgba(0,0,0,0.45)" : "0 1px 0 rgba(255,255,255,0.05)";
  const barHeight = scrolled ? "68px" : "78px";

  return (
    <>
      {/* ══════════════════════════════════════════════════
          HEADER SHELL
      ══════════════════════════════════════════════════ */}
      <header
        role="banner"
        style={{
          position: "fixed",
          top: "20px",
          left: "50%",
          transform: `translateX(-50%) translateY(${hideBar && !isOpen ? "-160%" : "0px"})`,
          zIndex: 50,
          width: "91vw",
          maxWidth: "1360px",
          transition: "transform 0.44s cubic-bezier(0.76,0,0.24,1)",
          willChange: "transform",
          pointerEvents: "none",
        }}
      >
        {/* ── NAVBAR PILL ─────────────────────────────── */}
        <div
          role="navigation"
          aria-label="Main navigation"
          style={{
            pointerEvents: "auto",
            height: barHeight,
            display: "grid",
            /* 3-column: logo | links | cta
               logo and cta are auto-width, links fill the center */
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            padding: "0 10px 0 24px",
            borderRadius: "20px",
            background: barBg,
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            boxShadow: barShadow,
            transition:
              "height 0.38s cubic-bezier(0.76,0,0.24,1), background 0.38s ease, box-shadow 0.38s ease",
          }}
        >

          {/* ── COL 1 — LOGO (left-aligned) ─────────── */}
          <div style={{ display: "flex", alignItems: "center" }}>
            <Link
              to="/"
              aria-label={BUSINESS.name}
              style={{ textDecoration: "none", display: "inline-flex" }}
            >
              <BrandMark compact={scrolled} />
            </Link>
          </div>

          {/* ── COL 2 — DESKTOP NAV (truly centred) ──── */}
          <nav
            aria-label="Desktop navigation"
            className="hidden md:flex"
            style={{ alignItems: "center", gap: "4px" }}
          >
            {NAV_LINKS.map(({ label, href }) => {
              const active = isActive(href);
              return (
                <DesktopLink
                  key={href}
                  href={href}
                  label={label}
                  active={active}
                />
              );
            })}
          </nav>

          {/* On mobile col-2 is empty — grid still holds space */}
          <div className="md:hidden" />

          {/* ── COL 3 — CTA + HAMBURGER (right-aligned) ─ */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: "10px",
            }}
          >
            {/* Desktop CTA */}
            <CTAButton
              className="hidden md:flex"
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.startProject)}
            />

            {/* Mobile: compact CTA + hamburger */}
            <CTAButton
              className="flex md:hidden"
              href={getWhatsAppUrl(WHATSAPP_MESSAGES.startProject)}
              compact
            />
            <HamburgerBtn open={isOpen} onClick={() => setIsOpen(v => !v)} />
          </div>

        </div>
      </header>

      {/* ══════════════════════════════════════════════════
          MOBILE DRAWER
      ══════════════════════════════════════════════════ */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="md:hidden"
        style={{
          display: "none",
          position: "fixed",
          /* sits 10px below the navbar pill (20 top + 78 height + 10 gap) */
          top: "116px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "91vw",
          maxWidth: "1360px",
          zIndex: 49,
          flexDirection: "column",
          borderRadius: "18px",
          overflow: "hidden",
          background: "rgba(13,13,13,0.98)",
          border: "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        {/* Nav links */}
        <nav
          aria-label="Mobile navigation"
          style={{ padding: "10px 8px 8px" }}
        >
          {NAV_LINKS.map(({ label, href }, i) => {
            const active = isActive(href);
            return (
              <Link
                key={href}
                to={href}
                onClick={() => setIsOpen(false)}
                className="nd-link"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "15px 16px",
                  borderRadius: "12px",
                  textDecoration: "none",
                  opacity: 0, // GSAP animates
                  background: active ? "rgba(255,212,0,0.08)" : "transparent",
                  transition: "background 0.15s ease",
                }}
                onMouseEnter={e => {
                  if (!active)
                    (e.currentTarget as HTMLElement).style.background =
                      "rgba(255,255,255,0.04)";
                }}
                onMouseLeave={e => {
                  if (!active)
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                }}
              >
                <span style={{
                  fontSize: "15px",
                  fontWeight: active ? 700 : 500,
                  letterSpacing: "0em",
                  color: active ? "#ffd400" : "rgba(255,255,255,0.65)",
                }}>
                  {label}
                </span>
                <span style={{
                  fontSize: "10px",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: active ? "#ffd400" : "rgba(255,255,255,0.18)",
                  fontVariantNumeric: "tabular-nums",
                }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Divider */}
        <div style={{
          margin: "0 16px",
          height: "1px",
          background: "rgba(255,255,255,0.06)",
        }} />

        {/* Bottom: CTA + meta */}
        <div
          className="nd-bottom"
          style={{
            padding: "12px 12px 16px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            opacity: 0,
          }}
        >
          <a
            href={getWhatsAppUrl(WHATSAPP_MESSAGES.startProject)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              padding: "15px 20px",
              borderRadius: "12px",
              background: "#ffd400",
              color: "#000",
              fontSize: "13px",
              fontWeight: 800,
              letterSpacing: "0.04em",
              textDecoration: "none",
              transition: "opacity 0.15s ease",
            }}
            onMouseEnter={e =>
              ((e.currentTarget as HTMLElement).style.opacity = "0.9")
            }
            onMouseLeave={e =>
              ((e.currentTarget as HTMLElement).style.opacity = "1")
            }
          >
            <WAIcon size={15} />
            Let's Talk
            <ArrowIcon />
          </a>

          <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
          }}>
            <a
              href={`tel:${BUSINESS.phoneRaw}`}
              style={{
                fontSize: "11px",
                color: "rgba(255,255,255,0.22)",
                textDecoration: "none",
              }}
            >
              {BUSINESS.phone}
            </a>
            <span style={{ color: "rgba(255,255,255,0.1)", fontSize: "14px" }}>·</span>
            <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.22)" }}>
              Nagpur, India
            </span>
          </div>
        </div>
      </div>

      {/* Mobile backdrop */}
      {isOpen && (
        <div
          className="md:hidden"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 48,
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(3px)",
            WebkitBackdropFilter: "blur(3px)",
          }}
        />
      )}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════
   SUB-COMPONENTS
═══════════════════════════════════════════════════════════ */

/** Desktop nav link with animated underline */
function DesktopLink({
  href, label, active,
}: {
  href: string; label: string; active: boolean;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: "relative",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "8px 16px",
        textDecoration: "none",
        fontSize: "14px",
        fontWeight: active ? 600 : 500,
        letterSpacing: "0em",
        color: active
          ? "#ffd400"
          : hovered
            ? "rgba(255,255,255,0.92)"
            : "rgba(255,255,255,0.6)",
        transition: "color 0.18s ease",
        gap: "3px",
        /* Active gets a subtle dark surface */
        background: active ? "rgba(255,255,255,0.06)" : "transparent",
        borderRadius: "9999px",
      }}
      aria-current={active ? "page" : undefined}
    >
      {label}

      {/* 2px yellow underline — scales in on active, fades on hover */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "5px",
          left: "50%",
          transform: "translateX(-50%)",
          height: "2px",
          width: active ? "20px" : hovered ? "14px" : "0px",
          borderRadius: "2px",
          background: active ? "#ffd400" : "rgba(255,255,255,0.3)",
          transition: "width 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      />
    </Link>
  );
}

/** Primary CTA */
function CTAButton({
  href,
  compact = false,
  className = "",
}: {
  href: string;
  compact?: boolean;
  className?: string;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: compact ? "6px" : "8px",
        padding: compact ? "10px 16px" : "12px 22px",
        height: compact ? "40px" : "46px",
        borderRadius: "14px",
        background: "#ffd400",
        color: "#000",
        fontSize: compact ? "11px" : "13px",
        fontWeight: 800,
        letterSpacing: "0.03em",
        textDecoration: "none",
        whiteSpace: "nowrap",
        flexShrink: 0,
        transition: "opacity 0.15s ease, transform 0.2s ease",
        opacity: hovered ? 0.88 : 1,
        transform: hovered ? "translateY(-1px)" : "translateY(0)",
      }}
    >
      {compact ? null : <WAIcon size={14} />}
      {compact ? "Talk" : "Let's Talk"}
      <span
        style={{
          display: "inline-flex",
          transform: hovered ? "translate(1px,-1px)" : "translate(0,0)",
          transition: "transform 0.2s ease",
        }}
      >
        <ArrowIcon />
      </span>
    </a>
  );
}

/** Hamburger button — morphs to X */
function HamburgerBtn({
  open, onClick,
}: {
  open: boolean; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-expanded={open}
      aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      className="md:hidden"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "42px",
        height: "42px",
        borderRadius: "11px",
        border: "1px solid rgba(255,255,255,0.12)",
        background: open ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.05)",
        cursor: "pointer",
        flexShrink: 0,
        transition: "background 0.2s ease, border-color 0.2s ease",
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.background =
          "rgba(255,255,255,0.1)";
        (e.currentTarget as HTMLElement).style.borderColor =
          "rgba(255,255,255,0.22)";
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.background = open
          ? "rgba(255,255,255,0.1)"
          : "rgba(255,255,255,0.05)";
        (e.currentTarget as HTMLElement).style.borderColor =
          "rgba(255,255,255,0.12)";
      }}
    >
      <span style={{ display: "flex", flexDirection: "column", gap: "5px", width: "16px" }}>
        {/* Top bar */}
        <span style={{
          display: "block",
          height: "1.5px",
          width: "100%",
          background: "rgba(255,255,255,0.85)",
          borderRadius: "2px",
          transformOrigin: "center",
          transition: "transform 0.3s cubic-bezier(0.76,0,0.24,1)",
          transform: open ? "translateY(6.5px) rotate(45deg)" : "none",
        }} />
        {/* Middle bar */}
        <span style={{
          display: "block",
          height: "1.5px",
          width: "60%",
          background: "rgba(255,255,255,0.4)",
          borderRadius: "2px",
          transformOrigin: "left center",
          transition: "opacity 0.2s ease, transform 0.25s ease",
          opacity: open ? 0 : 1,
          transform: open ? "scaleX(0)" : "scaleX(1)",
        }} />
        {/* Bottom bar */}
        <span style={{
          display: "block",
          height: "1.5px",
          width: "100%",
          background: "rgba(255,255,255,0.85)",
          borderRadius: "2px",
          transformOrigin: "center",
          transition: "transform 0.3s cubic-bezier(0.76,0,0.24,1)",
          transform: open ? "translateY(-6.5px) rotate(-45deg)" : "none",
        }} />
      </span>
    </button>
  );
}

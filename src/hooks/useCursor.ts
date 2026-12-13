import { useEffect } from "react";
import gsap from "gsap";

export function useCursor() {
  useEffect(() => {
    // Don't run on touch devices
    if (window.matchMedia("(hover: none)").matches) return;

    const dot = document.getElementById("sd-cursor");
    const ring = document.getElementById("sd-cursor-ring");
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.1, ease: "power1.out" });
      gsap.to(ring, { x: mouseX, y: mouseY, duration: 0.4, ease: "power2.out" });
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => window.removeEventListener("mousemove", onMove);
  }, []);
}

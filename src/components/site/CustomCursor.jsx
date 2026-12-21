import { useEffect, useRef, useState } from "react";

// Subtle pointer ring for fine-pointer desktops. Never blocks clicks or keyboard use.
export default function CustomCursor() {
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let targetX = x;
    let targetY = y;
    let hovering = false;
    let pressed = false;
    let raf = 0;

    const onMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
    };
    const onOver = (event) => {
      hovering = Boolean(
        event.target instanceof Element &&
          event.target.closest("a, button, [role='button'], input, select, textarea, label, [data-cursor]")
      );
    };
    const onDown = () => {
      pressed = true;
    };
    const onUp = () => {
      pressed = false;
    };
    const tick = () => {
      x += (targetX - x) * 0.16;
      y += (targetY - y) * 0.16;
      if (ringRef.current) {
        const scale = (hovering ? 1.85 : 1) * (pressed ? 0.85 : 1);
        ringRef.current.style.transform = `translate3d(${x - 14}px, ${y - 14}px, 0) scale(${scale})`;
        ringRef.current.style.opacity = hovering ? "1" : "0.65";
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] h-7 w-7 rounded-full border border-tangerine/80 bg-tangerine/5 opacity-0 shadow-[0_0_18px_rgba(255,138,31,0.35)] transition-[opacity] duration-300 will-change-transform"
    />
  );
}
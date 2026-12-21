import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";
import { useLaunch } from "@/components/site/LaunchProvider";

const styles = {
  primary: "bg-navy text-white hover:bg-navy/92 shadow-[0_18px_40px_-22px_rgba(18,35,74,0.75)]",
  light: "bg-white text-navy hover:bg-white/90 shadow-[0_18px_40px_-24px_rgba(18,35,74,0.6)]",
  accent: "bg-tangerine text-navy hover:brightness-95 shadow-[0_18px_40px_-22px_rgba(255,138,31,0.65)]",
  outline: "border border-hairline bg-white/70 text-navy hover:border-navy/25 hover:bg-white",
};

export default function DownloadButton({
  variant = "primary",
  className,
  label = "Download Modelary",
  onOpen,
  magnetic = false,
}) {
  const { openLaunch } = useLaunch();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  function handleMove(event) {
    if (!magnetic || reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(((event.clientX - (rect.left + rect.width / 2)) / rect.width) * 12);
    y.set(((event.clientY - (rect.top + rect.height / 2)) / rect.height) * 10);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      style={{ x: sx, y: sy }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onClick={() => {
        onOpen?.();
        openLaunch();
      }}
      className={cn(
        "btn-shine group inline-flex items-center justify-center gap-2 rounded-[12px] px-6 py-3.5 font-display text-[15px] font-bold tracking-[-0.01em] transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98]",
        styles[variant],
        className
      )}
    >
      {label}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </motion.button>
  );
}
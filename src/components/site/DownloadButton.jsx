import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLaunch } from "@/components/site/LaunchProvider";

const styles = {
  primary: "bg-navy text-white hover:bg-navy/92 shadow-[0_18px_40px_-22px_rgba(18,35,74,0.75)]",
  light: "bg-white text-navy hover:bg-white/90 shadow-[0_18px_40px_-24px_rgba(18,35,74,0.6)]",
  accent: "bg-tangerine text-navy hover:brightness-95",
  outline: "border border-hairline bg-white/60 text-navy hover:bg-white",
};

export default function DownloadButton({ variant = "primary", className, label = "Download Modelary", onOpen }) {
  const { openLaunch } = useLaunch();

  return (
    <button
      type="button"
      onClick={() => {
        onOpen?.();
        openLaunch();
      }}
      className={cn(
        "group inline-flex items-center justify-center gap-2 rounded-[10px] px-6 py-3.5 font-display text-[15px] font-medium tracking-[-0.01em] transition-all duration-300 active:scale-[0.99]",
        styles[variant],
        className
      )}
    >
      {label}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
    </button>
  );
}
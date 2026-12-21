import { cn } from "@/lib/utils";

export function Monogram({ className }) {
  return (
    <span
      className={cn(
        "relative grid h-9 w-9 shrink-0 place-items-center rounded-[11px] bg-navy",
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] text-white" fill="none">
        <path
          d="M4.5 19.5V4.5L12 12.6l7.5-8.1v15"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>
      <span className="absolute -right-[3px] -top-[3px] h-[7px] w-[7px] rounded-full bg-tangerine ring-[2.5px] ring-studio" />
    </span>
  );
}

export default function Wordmark({ className, tone = "navy", showMark = true }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      {showMark && <Monogram />}
      <span
        className={cn(
          "font-display text-[19px] font-semibold leading-none tracking-[-0.045em]",
          tone === "light" ? "text-white" : "text-navy"
        )}
      >
        Modelary
      </span>
    </span>
  );
}
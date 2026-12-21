import { cn } from "@/lib/utils";

// Official Modelary logo lockups, prepared from the supplied brand assets.
const LOGOS = {
  navy: "/logo/modelary-logo-horizontal-navy.png",
  light: "/logo/modelary-logo-horizontal-white.png",
};

export default function Wordmark({ className, tone = "navy" }) {
  return (
    <img
      src={LOGOS[tone === "light" ? "light" : "navy"]}
      alt="Modelary"
      width={547}
      height={110}
      draggable={false}
      className={cn("h-8 w-auto select-none", className)}
    />
  );
}
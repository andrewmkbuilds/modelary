import { cn } from "@/lib/utils";

export default function PhoneFrame({ children, className, tone = "navy" }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative aspect-[9/19] w-[210px] rounded-[2.4rem] p-[7px] shadow-phone",
        tone === "navy" ? "bg-navy" : "bg-white",
        className
      )}
    >
      <div className="absolute left-1/2 top-[13px] z-20 h-[5px] w-14 -translate-x-1/2 rounded-full bg-navy/25" />
      <div className="relative h-full w-full overflow-hidden rounded-[1.95rem] bg-studio">
        {children}
      </div>
    </div>
  );
}

export function TabBar({ active = "home" }) {
  const tabs = [
    { id: "home", label: "Home" },
    { id: "collection", label: "Collection" },
    { id: "wishlist", label: "Wishlist" },
    { id: "stats", label: "Stats" },
    { id: "profile", label: "Profile" },
  ];
  return (
    <div className="absolute inset-x-0 bottom-0 border-t border-hairline bg-white/95 px-2 pb-2 pt-1.5 backdrop-blur">
      <div className="flex items-end justify-between">
        {tabs.map((t) => {
          const isActive = t.id === active;
          return (
            <div key={t.id} className="flex flex-1 flex-col items-center gap-1">
              <span
                className={cn(
                  "h-[9px] w-[9px] rounded-[3px] border",
                  isActive ? "border-navy bg-navy" : "border-slateink/40 bg-transparent"
                )}
              />
              <span
                className={cn(
                  "font-mono text-[5px] uppercase tracking-[0.08em]",
                  isActive ? "text-navy" : "text-slateink"
                )}
              >
                {t.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
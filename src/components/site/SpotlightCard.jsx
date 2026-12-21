import { useCallback } from "react";
import { cn } from "@/lib/utils";

// Card wrapper with a soft highlight that follows the pointer (CSS vars only, no re-render).
export default function SpotlightCard({ as: Tag = "div", className, children, ...props }) {
  const handleMove = useCallback((event) => {
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    el.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }, []);

  return (
    <Tag onPointerMove={handleMove} className={cn("spotlight", className)} {...props}>
      {children}
    </Tag>
  );
}
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, X } from "lucide-react";
import DownloadButton from "@/components/site/DownloadButton";
import Wordmark from "@/components/site/Wordmark";
import { cn } from "@/lib/utils";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

export default function MobileMenu({ open, onClose, links, isActive }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] lg:hidden"
        >
          <div className="absolute inset-0 bg-navy/50 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ y: -18, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -12, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute inset-x-3 top-3 max-h-[calc(100dvh-1.5rem)] overflow-y-auto rounded-[24px] border border-hairline bg-white p-5 shadow-lift"
          >
            <div className="flex items-center justify-between">
              <Wordmark className="h-7" />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-xl border border-hairline text-navy transition-colors hover:bg-studio"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <motion.nav
              variants={container}
              initial="hidden"
              animate="show"
              className="mt-4 flex flex-col"
              aria-label="Mobile"
            >
              {links.map((link) => {
                const active = isActive?.(link);
                return (
                  <motion.div key={link.label} variants={item}>
                    <Link
                      to={link.to}
                      hash={link.hash}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className="flex items-center justify-between border-b border-hairline py-4 font-display text-[20px] font-bold tracking-[-0.025em] text-navy transition-colors last:border-0"
                    >
                      <span className="flex items-center gap-3">
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-tangerine" />}
                        {link.label}
                      </span>
                      <ArrowUpRight
                        className={cn("h-4 w-4", active ? "text-tangerine" : "text-slateink")}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </motion.nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.32, duration: 0.4 }}
            >
              <DownloadButton className="mt-5 w-full" onOpen={onClose} />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
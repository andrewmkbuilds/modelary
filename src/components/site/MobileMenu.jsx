import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import DownloadButton from "@/components/site/DownloadButton";
import Wordmark from "@/components/site/Wordmark";

export default function MobileMenu({ open, onClose, links }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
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
          <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            initial={{ y: -18, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="absolute inset-x-3 top-3 rounded-2xl border border-hairline bg-white p-5 shadow-lift"
          >
            <div className="flex items-center justify-between">
              <Wordmark className="h-7" />
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="grid h-9 w-9 place-items-center rounded-lg border border-hairline text-navy"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="mt-4 flex flex-col">
              {links.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  hash={link.hash}
                  onClick={onClose}
                  className="border-b border-hairline py-3.5 font-display text-[19px] font-medium tracking-[-0.02em] text-navy last:border-0"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <DownloadButton className="mt-5 w-full" onOpen={onClose} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
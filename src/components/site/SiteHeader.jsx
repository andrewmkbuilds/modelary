import { useCallback, useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Menu } from "lucide-react";
import Wordmark from "@/components/site/Wordmark";
import MobileMenu from "@/components/site/MobileMenu";
import DownloadButton from "@/components/site/DownloadButton";
import { cn } from "@/lib/utils";

const links = [
  { label: "Features", to: "/features" },
  { label: "Gallery", to: "/gallery" },
  { label: "Pricing", to: "/", hash: "pricing" },
  { label: "How It Works", to: "/", hash: "how-it-works" },
  { label: "About", to: "/about" },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const rawHash = useRouterState({ select: (s) => s.location.hash || "" });
  const hash = rawHash && !rawHash.startsWith("#") ? `#${rawHash}` : rawHash;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const isActive = (link) =>
    link.hash ? pathname === link.to && hash === `#${link.hash}` : pathname === link.to;

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-hairline bg-white/80 shadow-[0_12px_36px_-28px_rgba(18,35,74,0.5)] backdrop-blur-xl"
            : "border-b border-transparent bg-studio/70 backdrop-blur-md"
        )}
      >
        <div
          className={cn(
            "shell flex items-center justify-between gap-6 transition-all duration-300",
            scrolled ? "h-[62px]" : "h-[72px]"
          )}
        >
          <Link
            to="/"
            aria-label="Modelary home"
            className="shrink-0 transition-transform duration-300 hover:scale-[1.02]"
          >
            <Wordmark />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {links.map((link) => {
              const active = isActive(link);
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  hash={link.hash}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative py-2 font-display text-[14.5px] font-semibold tracking-[-0.005em] transition-colors",
                    active ? "text-navy" : "text-slateink hover:text-navy"
                  )}
                >
                  {link.label}
                  <span className="absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left scale-x-0 rounded-full bg-navy/25 transition-transform duration-300 group-hover:scale-x-100" />
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute -bottom-0.5 left-0 h-[2px] w-full rounded-full bg-tangerine"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <DownloadButton className="hidden px-5 py-2.5 text-[14px] sm:inline-flex" />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-[10px] border border-hairline bg-white text-navy transition-colors hover:border-navy/20 lg:hidden"
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={closeMenu} links={links} isActive={isActive} />
    </>
  );
}
import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-hairline bg-white/85 backdrop-blur-xl"
            : "border-b border-transparent bg-studio/70 backdrop-blur-md"
        )}
      >
        <div className="shell flex h-[70px] items-center justify-between gap-6">
          <Link to="/" aria-label="Modelary home" className="shrink-0">
            <Wordmark />
          </Link>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Primary">
            {links.map((link) => {
              const isActive = !link.hash && pathname === link.to;
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  hash={link.hash}
                  className={cn(
                    "group relative py-2 font-display text-[14.5px] font-medium tracking-[-0.005em] transition-colors",
                    isActive ? "text-navy" : "text-slateink hover:text-navy"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left scale-x-0 bg-tangerine transition-transform duration-300 group-hover:scale-x-100",
                      isActive && "scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <DownloadButton className="hidden px-5 py-2.5 text-[14px] sm:inline-flex" />
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-[10px] border border-hairline bg-white text-navy lg:hidden"
            >
              <Menu className="h-[18px] w-[18px]" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} links={links} />
    </>
  );
}
import { Link } from "@tanstack/react-router";
import Wordmark from "@/components/site/Wordmark";
import { SUPPORT_EMAIL } from "@/lib/seo";

const columns = [
  {
    title: "Product",
    items: [
      { label: "Features", to: "/features" },
      { label: "Pricing", to: "/", hash: "pricing" },
      { label: "How It Works", to: "/", hash: "how-it-works" },
      { label: "Gallery", to: "/", hash: "gallery" },
      { label: "Download", to: "/", hash: "download" },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", to: "/privacy" },
      { label: "Terms of Service", to: "/terms" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center">
        <span className="translate-y-[38%] select-none font-display text-[22vw] font-bold leading-none tracking-[-0.06em] text-white/[0.06]">
          Modelary
        </span>
      </div>

      <div className="shell relative pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Wordmark tone="light" />
            <p className="mt-4 max-w-[19rem] font-display text-[17px] leading-[1.5] text-white/75">
              Your Collection, Beautifully Organised.
            </p>
            <p className="mt-5 max-w-[21rem] text-[14px] leading-[1.7] text-white/65">
              A collection manager built for scale-model collectors. Coming to iOS and Android.
            </p>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="mt-4 inline-block text-[14px] text-ice underline decoration-white/20 underline-offset-4 transition-colors hover:text-tangerine"
            >
              {SUPPORT_EMAIL}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/60">
                  {col.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        hash={item.hash}
                        className="text-[14.5px] text-white/75 transition-colors hover:text-tangerine"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Modelary. All rights reserved.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em]">
            Designed for collectors
          </p>
        </div>
      </div>
    </footer>
  );
}
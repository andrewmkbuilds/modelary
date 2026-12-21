import { Lock, UserCheck, Images, SlidersHorizontal } from "lucide-react";
import Reveal from "@/components/site/Reveal";

const points = [
  {
    icon: Lock,
    title: "Private collection records",
    copy: "Your collection starts private. Nothing is published unless you decide it is.",
  },
  {
    icon: UserCheck,
    title: "Account-based access",
    copy: "Records are tied to your account, so your library follows you, not your device.",
  },
  {
    icon: Images,
    title: "Your own photographs",
    copy: "Uploaded photos of your models stay attached to your records, in your library.",
  },
  {
    icon: SlidersHorizontal,
    title: "You control sharing",
    copy: "Choose what you share and what stays in your private collection.",
  },
];

export default function Privacy() {
  return (
    <section className="bg-studio py-20 sm:py-28">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow flex items-center gap-3">
              <span className="h-px w-8 bg-navy/25" />
              Privacy and ownership
            </p>
            <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-navy">
              Your Collection.
              <br />
              <span className="font-serif font-normal italic">Your Space.</span>
            </h2>
            <p className="mt-6 max-w-[38ch] text-[17px] leading-[1.65] text-slateink">
              Your collection is personal. Modelary is designed to keep your collection
              information private and under your control.
            </p>
          </Reveal>

          <div className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden rounded-[20px] border border-hairline bg-hairline sm:grid-cols-2">
              {points.map((point, i) => (
                <Reveal key={point.title} delay={i * 0.06} className="bg-white">
                  <div className="h-full p-6">
                    <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-ice/60 text-navy">
                      <point.icon className="h-[17px] w-[17px]" strokeWidth={1.7} />
                    </span>
                    <h3 className="mt-4 font-display text-[16px] font-semibold tracking-[-0.015em] text-navy">
                      {point.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-slateink">{point.copy}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
import { Check } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SpotlightCard from "@/components/site/SpotlightCard";
import DownloadButton from "@/components/site/DownloadButton";

const plans = [
  {
    name: "Free",
    badge: null,
    price: "Free",
    period: "to start",
    summary: "Everything you need to bring a small collection under control.",
    features: [
      "Up to 50 models in your library",
      "Full model records with condition and packaging",
      "Photographs on every model",
      "Wishlist and basic collection statistics",
      "Private by default",
    ],
    cta: "Start free at launch",
    variant: "outline",
    featured: false,
  },
  {
    name: "Collector Pro",
    badge: "Coming Soon",
    price: "Coming Soon",
    period: "",
    summary: "For collections that keep growing.",
    features: [
      "Unlimited models",
      "Unlimited photographs per model",
      "Full statistics, spending and value history",
      "Wishlist priorities and build logs",
      "Priority email support",
    ],
    cta: "Notify me when Collector Pro launches",
    variant: "accent",
    featured: true,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative scroll-mt-24 overflow-hidden border-t border-hairline bg-studio py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-lines opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div className="shell relative">
        <Reveal className="mx-auto max-w-[44rem] text-center">
          <p className="eyebrow flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-navy/25" />
            Pricing
            <span className="h-px w-8 bg-navy/25" />
          </p>
          <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-navy">
            Free to Start. Paid Plans Coming Soon.
          </h2>
          <p className="mx-auto mt-5 max-w-[48ch] text-[16.5px] leading-[1.65] text-slateink">
            Modelary is free to download and free to start. Collector Pro is on its way, and final
            pricing will be confirmed before launch.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-[920px] items-stretch gap-5 lg:grid-cols-2">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.1} className="h-full">
              <SpotlightCard
                className={`relative flex h-full flex-col rounded-[26px] p-7 transition-all duration-500 hover:-translate-y-1.5 sm:p-9 ${
                  plan.featured
                    ? "spotlight-dark border border-white/10 bg-navy text-white shadow-lift"
                    : "border border-hairline bg-white shadow-card hover:shadow-lift"
                }`}
              >
                {plan.badge && (
                  <span className="absolute right-6 top-6 rounded-full bg-tangerine px-2.5 py-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-navy">
                    {plan.badge}
                  </span>
                )}

                <h3
                  className={`font-display text-[20px] font-bold tracking-[-0.02em] ${
                    plan.featured ? "text-white" : "text-navy"
                  }`}
                >
                  {plan.name}
                </h3>

                <div className="mt-5 flex min-h-[48px] items-baseline gap-2">
                  <span
                    className={`font-display font-extrabold leading-none tracking-[-0.04em] ${
                      plan.price === "Coming Soon" ? "text-[32px] sm:text-[38px]" : "text-[48px]"
                    } ${plan.featured ? "text-white" : "text-navy"}`}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      className={`text-[14px] ${plan.featured ? "text-white/70" : "text-slateink"}`}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>

                <p
                  className={`mt-4 text-[14.5px] leading-[1.6] ${
                    plan.featured ? "text-white/75" : "text-slateink"
                  }`}
                >
                  {plan.summary}
                </p>

                <ul
                  className={`mt-6 space-y-2.5 border-t pt-6 ${
                    plan.featured ? "border-white/15" : "border-hairline"
                  }`}
                >
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex gap-2.5 text-[14px] leading-[1.55] ${
                        plan.featured ? "text-white" : "text-navy"
                      }`}
                    >
                      <Check
                        className="mt-[3px] h-3.5 w-3.5 shrink-0 text-tangerine"
                        strokeWidth={2.4}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-2">
                  <DownloadButton
                    variant={plan.variant}
                    label={plan.cta}
                    className="w-full"
                    magnetic
                  />
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-8 text-center">
          <p className="mx-auto max-w-[62ch] text-[13px] leading-[1.7] text-slateink">
            Collector Pro is coming soon. Final pricing and plan details will be confirmed before
            launch, and the free plan is free to use. Questions? Email{" "}
            <a
              href="mailto:support@modelary.xyz"
              className="font-medium text-navy underline decoration-hairline underline-offset-2 hover:decoration-navy"
            >
              support@modelary.xyz
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
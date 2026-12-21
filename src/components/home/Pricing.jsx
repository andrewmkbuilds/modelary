import { Check } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import DownloadButton from "@/components/site/DownloadButton";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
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
    name: "Plus",
    price: "$4.99",
    period: "per month",
    alt: "or $39.99 per year, save 33%",
    summary: "For collections that keep growing.",
    features: [
      "Unlimited models",
      "Unlimited photographs per model",
      "Full statistics, spending and value history",
      "Wishlist priorities and build logs",
      "Priority email support",
    ],
    cta: "Choose Plus at launch",
    variant: "accent",
    featured: true,
  },
  {
    name: "Lifetime",
    price: "$79.99",
    period: "one-time",
    summary: "Pay once and keep every Plus feature for good.",
    features: [
      "Everything in Plus",
      "One payment, no subscription",
      "Unlimited models and photographs",
      "Priority email support",
    ],
    cta: "Choose Lifetime at launch",
    variant: "primary",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 border-t border-hairline bg-studio py-20 sm:py-28">
      <div className="shell">
        <Reveal className="mx-auto max-w-[42rem] text-center">
          <p className="eyebrow flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-navy/25" />
            Pricing
            <span className="h-px w-8 bg-navy/25" />
          </p>
          <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-navy">
            Free to Start. Pay Only When You Grow.
          </h2>
          <p className="mx-auto mt-5 max-w-[48ch] text-[16.5px] leading-[1.65] text-slateink">
            Modelary is free to download and free to use. Paid extras are optional and simply give
            larger collections more room.
          </p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-4 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08} className="h-full">
              <article
                className={`relative flex h-full flex-col rounded-[24px] p-7 sm:p-8 ${
                  plan.featured
                    ? "bg-navy text-white shadow-lift"
                    : "border border-hairline bg-white shadow-card"
                }`}
              >
                {plan.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-tangerine px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-navy">
                    Most popular
                  </span>
                )}

                <h3
                  className={`font-display text-[19px] font-semibold tracking-[-0.02em] ${
                    plan.featured ? "text-white" : "text-navy"
                  }`}
                >
                  {plan.name}
                </h3>

                <div className="mt-5 flex items-baseline gap-2">
                  <span
                    className={`font-display text-[46px] font-semibold leading-none tracking-[-0.04em] ${
                      plan.featured ? "text-white" : "text-navy"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span className={`text-[14px] ${plan.featured ? "text-white/70" : "text-slateink"}`}>
                    {plan.period}
                  </span>
                </div>
                <p
                  className={`mt-1 min-h-[20px] text-[12.5px] ${
                    plan.featured ? "text-ice" : "text-slateink"
                  }`}
                >
                  {plan.alt ?? ""}
                </p>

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
                  <DownloadButton variant={plan.variant} label={plan.cta} className="w-full" />
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8 text-center">
          <p className="mx-auto max-w-[62ch] text-[13px] leading-[1.7] text-slateink">
            Prices in USD. Paid extras are optional and never required to use the free plan. Final
            pricing is shown in the App Store and Google Play before any purchase. Questions? Email{" "}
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
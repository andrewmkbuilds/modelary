import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import ValueStrip from "@/components/home/ValueStrip";
import Features from "@/components/home/Features";
import FeaturePillars from "@/components/home/FeaturePillars";
import HowItWorks from "@/components/home/HowItWorks";
import Gallery from "@/components/home/Gallery";
import CategoryExplorer from "@/components/home/CategoryExplorer";
import InteractiveShowcase from "@/components/home/InteractiveShowcase";
import Privacy from "@/components/home/Privacy";
import Pricing from "@/components/home/Pricing";
import FinalCta from "@/components/home/FinalCta";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/_site/")({
  head: () =>
    pageMeta({
      title: "Modelary — Your Collection, Beautifully Organised",
      description:
        "Modelary is the collection manager for scale-model collectors. Catalogue every diecast car, aircraft, motorcycle, ship, train and model kit in one beautifully organised app.",
      path: "/",
    }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <ValueStrip />
      <Features />
      <FeaturePillars />
      <HowItWorks />
      <Gallery />
      <CategoryExplorer />
      <InteractiveShowcase />
      <Privacy />
      <Pricing />
      <FinalCta />
    </>
  );
}
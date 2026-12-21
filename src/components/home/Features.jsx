import Reveal from "@/components/site/Reveal";
import CollectionCard from "@/components/home/features/CollectionCard";
import RecordsCard from "@/components/home/features/RecordsCard";
import WishlistCard from "@/components/home/features/WishlistCard";
import StatsCard from "@/components/home/features/StatsCard";
import BuildLogCard from "@/components/home/features/BuildLogCard";
import SearchCard from "@/components/home/features/SearchCard";

export default function Features() {
  return (
    <section id="features" className="scroll-mt-24 bg-studio py-20 sm:py-28">
      <div className="shell">
        <Reveal className="max-w-[46rem]">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-navy/25" />
            The product
          </p>
          <h2 className="mt-5 font-display text-[clamp(2rem,3.8vw,3.3rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-navy">
            Everything Your Collection Needs.
          </h2>
          <p className="mt-5 max-w-[54ch] text-[17px] leading-[1.65] text-slateink">
            From your first model to hundreds of collectibles, Modelary helps you keep everything
            in order.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          <CollectionCard className="lg:col-span-7" />
          <RecordsCard className="lg:col-span-5" />
          <WishlistCard className="lg:col-span-5" />
          <StatsCard className="lg:col-span-7" />
          <BuildLogCard className="lg:col-span-6" />
          <SearchCard className="lg:col-span-6" />
        </div>
      </div>
    </section>
  );
}
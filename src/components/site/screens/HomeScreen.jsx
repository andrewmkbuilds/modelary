import { Image } from "@/components/ui/image";
import { media } from "@/lib/media";
import { TabBar } from "@/components/site/PhoneFrame";

export default function HomeScreen() {
  return (
    <div className="flex h-full flex-col bg-studio pt-6">
      <div className="px-3.5">
        <p className="font-mono text-[5.5px] uppercase tracking-[0.16em] text-slateink">
          Monday, 21 December
        </p>
        <h4 className="mt-1 font-display text-[13px] font-semibold tracking-[-0.02em] text-navy">
          Your Collection
        </h4>
      </div>

      <div className="mt-2.5 px-3.5">
        <div className="rounded-2xl bg-navy p-2.5 text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="font-mono text-[5px] uppercase tracking-[0.16em] text-white/55">Models</p>
              <p className="mt-0.5 font-display text-[22px] font-semibold leading-none tracking-[-0.03em]">
                142
              </p>
            </div>
            <span className="rounded-full bg-tangerine px-1.5 py-[3px] font-mono text-[5px] font-medium uppercase tracking-[0.08em] text-navy">
              +6 this month
            </span>
          </div>
          <div className="mt-2.5 flex gap-4 border-t border-white/12 pt-2">
            <div>
              <p className="font-mono text-[4.5px] uppercase tracking-[0.14em] text-white/50">
                Est. value
              </p>
              <p className="mt-0.5 text-[7.5px] font-semibold tracking-[-0.01em]">AED 61,480</p>
            </div>
            <div>
              <p className="font-mono text-[4.5px] uppercase tracking-[0.14em] text-white/50">
                Wishlist
              </p>
              <p className="mt-0.5 text-[7.5px] font-semibold tracking-[-0.01em]">9</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-3 px-3.5">
        <div className="flex items-center justify-between">
          <p className="font-mono text-[5.5px] uppercase tracking-[0.14em] text-slateink">
            Recently added
          </p>
          <p className="font-mono text-[5.5px] text-slateink/70">See all</p>
        </div>
        <div className="mt-1.5 grid grid-cols-3 gap-1.5">
          {[media.diecast, media.aircraft, media.ship].map((src) => (
            <div key={src} className="relative aspect-square overflow-hidden rounded-lg bg-ice/40">
              <Image src={src} alt="" fittingType="fill" className="absolute inset-0 h-full w-full" />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-auto px-3.5 pb-2">
        <div className="flex items-center justify-center gap-1.5 rounded-xl bg-tangerine py-2">
          <span className="font-display text-[7px] font-semibold text-navy">Add model</span>
        </div>
      </div>

      <TabBar active="home" />
    </div>
  );
}
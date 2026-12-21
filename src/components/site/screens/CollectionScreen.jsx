import { Image } from "@/components/ui/image";
import { media } from "@/lib/media";
import { TabBar } from "@/components/site/PhoneFrame";

const models = [
  { name: "911 Carrera RS", maker: "Schuco · 1:18", img: media.diecast },
  { name: "Spitfire Mk IX", maker: "Corgi · 1:72", img: media.aircraft },
  { name: "Café Racer 900", maker: "Welly · 1:12", img: media.motorcycle },
  { name: "Class 52 Diesel", maker: "Bachmann · 1:76", img: media.train },
];

export default function CollectionScreen() {
  return (
    <div className="flex h-full flex-col bg-studio pt-6">
      <div className="px-3.5">
        <div className="flex items-center justify-between">
          <h4 className="font-display text-[13px] font-semibold tracking-[-0.02em] text-navy">
            Collection
          </h4>
          <span className="font-mono text-[6px] uppercase tracking-[0.14em] text-slateink">
            142 models
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5 rounded-lg border border-hairline bg-white px-2 py-1.5">
          <span className="h-[6px] w-[6px] rounded-full border border-slateink/60" />
          <span className="font-body text-[6.5px] text-slateink">Search name, code, scale…</span>
        </div>
        <div className="mt-2 flex gap-1.5">
          {["All", "Diecast", "Aircraft", "Kits"].map((chip, i) => (
            <span
              key={chip}
              className={
                i === 0
                  ? "rounded-full bg-navy px-2 py-[3px] font-mono text-[5.5px] uppercase tracking-[0.1em] text-white"
                  : "rounded-full border border-hairline bg-white px-2 py-[3px] font-mono text-[5.5px] uppercase tracking-[0.1em] text-slateink"
              }
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 grid flex-1 grid-cols-2 gap-2 overflow-hidden px-3.5">
        {models.map((m) => (
          <div key={m.name} className="overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgba(18,35,74,0.06)]">
            <div className="relative aspect-[4/3] w-full bg-ice/40">
              <Image
                src={m.img}
                alt=""
                fittingType="fill"
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <div className="px-1.5 py-1.5">
              <p className="truncate font-display text-[6.5px] font-semibold leading-tight text-navy">
                {m.name}
              </p>
              <p className="mt-0.5 truncate font-mono text-[5px] uppercase tracking-[0.08em] text-slateink">
                {m.maker}
              </p>
            </div>
          </div>
        ))}
      </div>

      <TabBar active="collection" />
    </div>
  );
}
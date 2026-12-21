import { Image } from "@/components/ui/image";
import { media } from "@/lib/media";

const specs = [
  ["Manufacturer", "Schuco"],
  ["Product code", "450039800"],
  ["Scale", "1:18"],
  ["Edition", "Limited · 1 of 999"],
  ["Condition", "Mint · boxed"],
];

export default function DetailScreen() {
  return (
    <div className="flex h-full flex-col bg-white pt-6">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ice/40">
        <Image src={media.diecast} alt="" fittingType="fill" className="absolute inset-0 h-full w-full" />
        <div className="absolute left-2 top-2 rounded-full bg-white/90 px-1.5 py-[3px] font-mono text-[5px] uppercase tracking-[0.1em] text-navy">
          ← Back
        </div>
      </div>

      <div className="flex-1 px-3.5 pt-2.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h4 className="font-display text-[11px] font-semibold leading-tight tracking-[-0.02em] text-navy">
              911 Carrera RS
            </h4>
            <p className="mt-0.5 font-mono text-[5px] uppercase tracking-[0.12em] text-slateink">
              Schuco · 1:18
            </p>
          </div>
          <span className="rounded-full bg-ice px-1.5 py-[3px] font-mono text-[5px] uppercase tracking-[0.1em] text-navy">
            Diecast
          </span>
        </div>

        <div className="mt-2.5 divide-y divide-hairline rounded-xl border border-hairline">
          {specs.map(([k, v]) => (
            <div key={k} className="flex items-center justify-between px-2 py-[5px]">
              <span className="font-mono text-[4.8px] uppercase tracking-[0.1em] text-slateink">
                {k}
              </span>
              <span className="font-body text-[5.5px] font-medium text-navy">{v}</span>
            </div>
          ))}
        </div>

        <div className="mt-2 rounded-xl bg-studio p-2">
          <p className="font-mono text-[4.8px] uppercase tracking-[0.12em] text-slateink">
            Purchase · est. value
          </p>
          <div className="mt-1 flex items-end justify-between">
            <p className="font-display text-[9px] font-semibold text-navy">AED 1,240</p>
            <p className="font-display text-[9px] font-semibold text-slateink">AED 1,850</p>
          </div>
        </div>
      </div>

      <div className="flex gap-1.5 px-3.5 pb-3 pt-2">
        <span className="flex-1 rounded-lg bg-navy py-1.5 text-center font-display text-[6px] font-medium text-white">
          Edit record
        </span>
        <span className="rounded-lg border border-hairline px-2 py-1.5 font-mono text-[5px] uppercase tracking-[0.1em] text-slateink">
          Photos 6
        </span>
      </div>
    </div>
  );
}
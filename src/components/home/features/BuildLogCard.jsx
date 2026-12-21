import { Image } from "@/components/ui/image";
import FeatureShell from "@/components/home/features/FeatureShell";
import { media } from "@/lib/media";

export default function BuildLogCard({ className }) {
  return (
    <FeatureShell
      index="05"
      title="Build Logs"
      copy="Document the progress of your model kits, from first sprue to finished display piece."
      className={className}
    >
      <div className="rounded-xl border border-hairline bg-studio/60 p-3">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-tangerine px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-navy">
            In progress
          </span>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.1em] text-slateink">
            62% complete
          </span>
        </div>
        <div className="mt-3 h-[6px] w-full overflow-hidden rounded-full bg-white">
          <div className="h-full w-[62%] rounded-full bg-navy" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[media.plastic, media.macro, media.military].map((src) => (
            <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white">
              <Image src={src} alt="" fittingType="fill" className="absolute inset-0 h-full w-full" />
            </div>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Primer", "Paints used", "Decals", "Notes"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-hairline bg-white px-2 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-slateink"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </FeatureShell>
  );
}
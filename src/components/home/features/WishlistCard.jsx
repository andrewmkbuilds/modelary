import { Image } from "@/components/ui/image";
import FeatureShell from "@/components/home/features/FeatureShell";
import { media } from "@/lib/media";

const items = [
  { name: "F40 Competizione", maker: "Bburago · 1:18", price: "AED 2,400", priority: "High", img: media.diecast },
  { name: "P-51D Mustang", maker: "Hobby Master · 1:48", price: "AED 780", priority: "Medium", img: media.aircraft },
];

const priorityStyle = {
  High: "bg-tangerine text-navy",
  Medium: "bg-ice text-navy",
  Low: "bg-studio text-slateink",
};

export default function WishlistCard({ className }) {
  return (
    <FeatureShell
      index="03"
      title="Your Wishlist"
      copy="Keep track of the models you want to add next, with expected prices and priorities."
      className={className}
    >
      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.name}
            className="flex items-center gap-3 rounded-xl border border-hairline bg-studio/60 p-2.5"
          >
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg bg-white">
              <Image src={item.img} alt="" fittingType="fill" className="absolute inset-0 h-full w-full" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[13px] font-semibold text-navy">{item.name}</p>
              <p className="truncate font-mono text-[9px] uppercase tracking-[0.1em] text-slateink">
                {item.maker}
              </p>
            </div>
            <div className="text-right">
              <p className="text-[12px] font-medium text-navy">{item.price}</p>
              <span
                className={`mt-1 inline-block rounded-full px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] ${priorityStyle[item.priority]}`}
              >
                {item.priority}
              </span>
            </div>
          </div>
        ))}
        <div className="flex items-center justify-between rounded-xl border border-dashed border-hairline px-3 py-2">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.12em] text-slateink">
            Expected total
          </span>
          <span className="text-[12px] font-medium text-navy">AED 3,180</span>
        </div>
      </div>
    </FeatureShell>
  );
}
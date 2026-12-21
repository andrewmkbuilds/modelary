import { Image } from "@/components/ui/image";
import { media } from "@/lib/media";
import { TabBar } from "@/components/site/PhoneFrame";

const items = [
  { name: "F40 Competizione", maker: "Bburago · 1:18", price: "AED 2,400", priority: "High", img: media.diecast },
  { name: "P-51D Mustang", maker: "Hobby Master · 1:48", price: "AED 780", priority: "Medium", img: media.aircraft },
  { name: "Norton Manx", maker: "Minichamps · 1:12", price: "AED 1,150", priority: "Low", img: media.motorcycle },
];

const priorityStyle = {
  High: "bg-tangerine text-navy",
  Medium: "bg-ice text-navy",
  Low: "bg-studio text-slateink",
};

export default function WishlistScreen() {
  return (
    <div className="flex h-full flex-col bg-studio pt-6">
      <div className="flex items-center justify-between px-3.5">
        <h4 className="font-display text-[13px] font-semibold tracking-[-0.02em] text-navy">
          Wishlist
        </h4>
        <span className="rounded-full bg-navy px-1.5 py-[3px] font-mono text-[5px] uppercase tracking-[0.1em] text-white">
          + Add
        </span>
      </div>

      <div className="mt-2.5 flex-1 space-y-1.5 px-3.5">
        {items.map((item) => (
          <div key={item.name} className="flex items-center gap-2 rounded-xl bg-white p-1.5 shadow-[0_1px_2px_rgba(18,35,74,0.06)]">
            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-lg bg-ice/40">
              <Image src={item.img} alt="" fittingType="fill" className="absolute inset-0 h-full w-full" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-display text-[6.5px] font-semibold leading-tight text-navy">
                {item.name}
              </p>
              <p className="mt-0.5 truncate font-mono text-[4.8px] uppercase tracking-[0.08em] text-slateink">
                {item.maker}
              </p>
              <p className="mt-0.5 text-[5.5px] font-medium text-navy">{item.price}</p>
            </div>
            <span
              className={`rounded-full px-1.5 py-[2.5px] font-mono text-[4.5px] uppercase tracking-[0.08em] ${priorityStyle[item.priority]}`}
            >
              {item.priority}
            </span>
          </div>
        ))}

        <div className="rounded-xl border border-dashed border-hairline px-2 py-2 text-center">
          <p className="font-mono text-[5px] uppercase tracking-[0.1em] text-slateink">
            Expected total · AED 4,330
          </p>
        </div>
      </div>

      <TabBar active="wishlist" />
    </div>
  );
}
import { TabBar } from "@/components/site/PhoneFrame";

const breakdown = [
  { label: "Diecast", value: 68, width: "86%" },
  { label: "Aircraft", value: 31, width: "52%" },
  { label: "Kits", value: 24, width: "40%" },
  { label: "Trains", value: 19, width: "30%" },
];

export default function StatsScreen() {
  return (
    <div className="flex h-full flex-col bg-studio pt-6">
      <div className="px-3.5">
        <h4 className="font-display text-[13px] font-semibold tracking-[-0.02em] text-navy">
          Statistics
        </h4>
        <p className="mt-0.5 font-mono text-[5px] uppercase tracking-[0.12em] text-slateink">
          Calculated from your records
        </p>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-1.5 px-3.5">
        <div className="rounded-xl bg-navy p-2 text-white">
          <p className="font-mono text-[4.5px] uppercase tracking-[0.12em] text-white/55">Total</p>
          <p className="mt-0.5 font-display text-[14px] font-semibold leading-none">142</p>
        </div>
        <div className="rounded-xl bg-ice p-2 text-navy">
          <p className="font-mono text-[4.5px] uppercase tracking-[0.12em] text-navy/60">Spent</p>
          <p className="mt-0.5 font-display text-[14px] font-semibold leading-none">38.2k</p>
        </div>
      </div>

      <div className="mt-2 px-3.5">
        <div className="rounded-xl bg-white p-2">
          <p className="font-mono text-[4.5px] uppercase tracking-[0.12em] text-slateink">
            By category
          </p>
          <div className="mt-1.5 space-y-1.5">
            {breakdown.map((row) => (
              <div key={row.label}>
                <div className="flex items-center justify-between">
                  <span className="font-body text-[5px] text-navy">{row.label}</span>
                  <span className="font-mono text-[4.5px] text-slateink">{row.value}</span>
                </div>
                <div className="mt-0.5 h-[3px] w-full rounded-full bg-studio">
                  <div className="h-full rounded-full bg-navy" style={{ width: row.width }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-2 px-3.5">
        <div className="flex items-center gap-2 rounded-xl border border-hairline bg-white p-2">
          <div
            className="h-8 w-8 rounded-full"
            style={{
              background:
                "conic-gradient(#12234A 0 48%, #D6E8F7 48% 72%, #FF8A1F 72% 88%, #E5EAF0 88% 100%)",
            }}
          />
          <div>
            <p className="font-mono text-[4.5px] uppercase tracking-[0.12em] text-slateink">
              Estimated value
            </p>
            <p className="font-display text-[9px] font-semibold text-navy">AED 61,480</p>
          </div>
        </div>
      </div>

      <TabBar active="stats" />
    </div>
  );
}
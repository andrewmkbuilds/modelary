import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, LayoutGrid, List, Search } from "lucide-react";
import { Image } from "@/components/ui/image";
import AnimatedCounter from "@/components/site/AnimatedCounter";
import { media } from "@/lib/media";
import { cn } from "@/lib/utils";

function DemoShell({ label, hint, children }) {
  return (
    <div className="relative overflow-hidden rounded-[26px] border border-hairline bg-white p-5 shadow-card sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-ice/60 blur-3xl"
      />
      <div className="relative flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-slateink">
          <span className="h-1.5 w-1.5 rounded-full bg-tangerine animate-pulse-dot" />
          {label}
        </span>
        <span className="rounded-full border border-hairline bg-studio px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-slateink">
          Sample data
        </span>
      </div>
      <div className="relative mt-4">{children}</div>
      {hint && <p className="relative mt-4 text-[12px] leading-[1.5] text-slateink">{hint}</p>}
    </div>
  );
}

const collectionModels = [
  { id: "1", name: "911 Carrera RS", maker: "Schuco · 1:18", condition: "Mint · boxed", img: media.diecast },
  { id: "2", name: "Spitfire Mk IX", maker: "Corgi · 1:72", condition: "Displayed", img: media.aircraft },
  { id: "3", name: "Café Racer 900", maker: "Welly · 1:12", condition: "Boxed", img: media.motorcycle },
  { id: "4", name: "Class 52 Diesel", maker: "Bachmann · 1:76", condition: "Mint", img: media.train },
];

function CollectionDemo() {
  const [view, setView] = useState("grid");
  const [selected, setSelected] = useState("1");

  return (
    <DemoShell
      label="Collection view"
      hint="Switch between grid and list, then tap a model to select it."
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex rounded-[10px] border border-hairline bg-studio p-1">
          {[
            { id: "grid", icon: LayoutGrid, label: "Grid" },
            { id: "list", icon: List, label: "List" },
          ].map((option) => {
            const Icon = option.icon;
            const active = view === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setView(option.id)}
                aria-pressed={active}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-display text-[12px] font-bold transition-colors",
                  active ? "bg-navy text-white" : "text-slateink hover:text-navy"
                )}
              >
                <Icon className="h-3.5 w-3.5" /> {option.label}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-slateink">
          142 models
        </span>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="mt-4"
        >
          {view === "grid" ? (
            <div className="grid grid-cols-2 gap-2.5">
              {collectionModels.map((model) => {
                const active = selected === model.id;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setSelected(model.id)}
                    aria-pressed={active}
                    className={cn(
                      "overflow-hidden rounded-[14px] border bg-white text-left transition-all duration-300",
                      active
                        ? "border-navy shadow-card"
                        : "border-hairline hover:-translate-y-0.5 hover:border-navy/20"
                    )}
                  >
                    <div className="relative aspect-[4/3] bg-ice/40">
                      <Image
                        src={model.img}
                        alt=""
                        fittingType="fill"
                        loading="lazy"
                        className="absolute inset-0 h-full w-full"
                      />
                    </div>
                    <div className="px-3 py-2.5">
                      <p className="truncate font-display text-[12.5px] font-bold text-navy">
                        {model.name}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[9px] uppercase tracking-[0.08em] text-slateink">
                        {model.maker}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-2">
              {collectionModels.map((model) => {
                const active = selected === model.id;
                return (
                  <button
                    key={model.id}
                    type="button"
                    onClick={() => setSelected(model.id)}
                    aria-pressed={active}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-[14px] border bg-white p-2 text-left transition-all duration-300",
                      active ? "border-navy shadow-card" : "border-hairline hover:border-navy/20"
                    )}
                  >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-[10px] bg-ice/40">
                      <Image
                        src={model.img}
                        alt=""
                        fittingType="fill"
                        loading="lazy"
                        className="absolute inset-0 h-full w-full"
                      />
                    </div>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-[12.5px] font-bold text-navy">
                        {model.name}
                      </span>
                      <span className="mt-0.5 block truncate font-mono text-[9px] uppercase tracking-[0.08em] text-slateink">
                        {model.maker} · {model.condition}
                      </span>
                    </span>
                    {active && <Check className="h-4 w-4 shrink-0 text-tangerine" />}
                  </button>
                );
              })}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </DemoShell>
  );
}

const recordTabs = [
  {
    id: "condition",
    label: "Condition",
    rows: [
      ["Condition", "Mint"],
      ["Packaging", "Original box"],
      ["Box kept", "Yes"],
      ["Display", "Top shelf"],
    ],
  },
  {
    id: "purchase",
    label: "Purchase",
    rows: [
      ["Bought", "12 Mar 2024"],
      ["Price", "AED 1,240"],
      ["Seller", "Collector's Market"],
      ["Currency", "AED"],
    ],
  },
  {
    id: "notes",
    label: "Notes",
    rows: [
      ["Edition", "Limited · 1 of 999"],
      ["Tags", "Porsche, 1973, Boxed"],
      ["Photos", "6 attached"],
      ["Note", "Stored away from sunlight"],
    ],
  },
];

function RecordDemo() {
  const [tab, setTab] = useState("condition");
  const current = recordTabs.find((t) => t.id === tab) ?? recordTabs[0];

  return (
    <DemoShell
      label="Model record"
      hint="Tap a tab to see the different details kept on one model."
    >
      <div className="flex items-center gap-3">
        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-[14px] bg-ice/40">
          <Image
            src={media.macro}
            alt=""
            fittingType="fill"
            loading="lazy"
            className="absolute inset-0 h-full w-full"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-[14px] font-bold text-navy">911 Carrera RS</p>
          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-slateink">
            Schuco · 1:18 · Product 450039800
          </p>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Record details"
        className="mt-4 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar"
      >
        {recordTabs.map((item) => {
          const active = item.id === tab;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 font-display text-[11.5px] font-bold transition-colors",
                active
                  ? "border-navy bg-navy text-white"
                  : "border-hairline bg-white text-slateink hover:border-navy/20 hover:text-navy"
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22 }}
          className="mt-3 divide-y divide-hairline rounded-[14px] border border-hairline bg-white"
        >
          {current.rows.map(([key, value]) => (
            <div key={key} className="flex items-center justify-between gap-4 px-3.5 py-2.5">
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-slateink">
                {key}
              </span>
              <span className="text-right text-[12px] font-medium text-navy">{value}</span>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </DemoShell>
  );
}

const wishlistItems = [
  { id: "f40", name: "F40 Competizione", maker: "Bburago · 1:18", price: 2400, priority: "High", img: media.diecast },
  { id: "p51", name: "P-51D Mustang", maker: "Hobby Master · 1:48", price: 780, priority: "Medium", img: media.aircraft },
  { id: "manx", name: "Norton Manx", maker: "Minichamps · 1:12", price: 1150, priority: "Low", img: media.motorcycle },
];

const priorityStyle = {
  High: "bg-tangerine text-navy",
  Medium: "bg-ice text-navy",
  Low: "bg-studio text-slateink",
};

function WishlistDemo() {
  const [arrived, setArrived] = useState([]);

  const toggle = (id) =>
    setArrived((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const expected = wishlistItems
    .filter((item) => !arrived.includes(item.id))
    .reduce((sum, item) => sum + item.price, 0);

  return (
    <DemoShell
      label="Wishlist"
      hint="Tap a model when it arrives to move it into your collection."
    >
      <div className="space-y-2">
        {wishlistItems.map((item) => {
          const isArrived = arrived.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              aria-pressed={isArrived}
              className={cn(
                "flex w-full items-center gap-3 rounded-[14px] border p-2 text-left transition-all duration-300",
                isArrived
                  ? "border-tangerine/40 bg-tangerine/[0.06]"
                  : "border-hairline bg-white hover:-translate-y-0.5 hover:border-navy/20"
              )}
            >
              <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-[10px] bg-ice/40">
                <Image
                  src={item.img}
                  alt=""
                  fittingType="fill"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    "block truncate font-display text-[12.5px] font-bold",
                    isArrived ? "text-slateink line-through" : "text-navy"
                  )}
                >
                  {item.name}
                </span>
                <span className="mt-0.5 block truncate font-mono text-[9px] uppercase tracking-[0.08em] text-slateink">
                  {item.maker}
                </span>
                <span className="mt-0.5 block font-mono text-[10px] font-medium text-navy">
                  AED {item.price.toLocaleString("en-US")}
                </span>
              </span>
              {isArrived ? (
                <span className="flex shrink-0 items-center gap-1 rounded-full bg-navy px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-white">
                  <Check className="h-2.5 w-2.5 text-tangerine" /> In
                </span>
              ) : (
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-1 font-mono text-[8px] uppercase tracking-[0.1em]",
                    priorityStyle[item.priority]
                  )}
                >
                  {item.priority}
                </span>
              )}
            </button>
          );
        })}
      </div>
      <div className="mt-3 rounded-[12px] border border-dashed border-hairline px-3 py-2.5 text-center">
        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-slateink">
          Expected total ·{" "}
          <span className="text-[11px] font-semibold text-navy">
            AED {expected.toLocaleString("en-US")}
          </span>
        </p>
      </div>
    </DemoShell>
  );
}

const breakdown = [
  { label: "Diecast", value: 68, width: "86%" },
  { label: "Aircraft", value: 31, width: "52%" },
  { label: "Kits", value: 24, width: "40%" },
  { label: "Trains", value: 19, width: "30%" },
];

function StatsDemo() {
  return (
    <DemoShell
      label="Collection statistics"
      hint="Figures animate into view and are calculated from the records you enter."
    >
      <div className="grid grid-cols-3 gap-2">
        <div className="rounded-[14px] bg-navy p-3 text-white">
          <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/60">Total</p>
          <p className="mt-1 font-mono text-[20px] font-semibold leading-none">
            <AnimatedCounter value={142} />
          </p>
        </div>
        <div className="rounded-[14px] bg-ice p-3 text-navy">
          <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-navy/60">Spent</p>
          <p className="mt-1 font-mono text-[20px] font-semibold leading-none">
            <AnimatedCounter value={38.2} decimals={1} suffix="k" />
          </p>
        </div>
        <div className="rounded-[14px] border border-hairline bg-white p-3 text-navy">
          <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-slateink">
            Wishlist
          </p>
          <p className="mt-1 font-mono text-[20px] font-semibold leading-none">
            <AnimatedCounter value={9} />
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-[14px] border border-hairline bg-white p-4">
        <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-slateink">
          By category
        </p>
        <div className="mt-3 space-y-2.5">
          {breakdown.map((row, i) => (
            <div key={row.label}>
              <div className="flex items-center justify-between">
                <span className="text-[11.5px] text-navy">{row.label}</span>
                <span className="font-mono text-[10px] text-slateink">{row.value}</span>
              </div>
              <div className="mt-1 h-[5px] w-full overflow-hidden rounded-full bg-studio">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: row.width }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-navy"
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3">
          <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-slateink">
            Estimated value
          </span>
          <span className="font-mono text-[13px] font-semibold text-navy">
            <AnimatedCounter value={61480} prefix="AED " />
          </span>
        </div>
      </div>
    </DemoShell>
  );
}

const buildStatuses = [
  { id: "not-started", label: "Not started", progress: 0 },
  { id: "in-progress", label: "In progress", progress: 60 },
  { id: "completed", label: "Completed", progress: 100 },
];

const buildSteps = ["Prime and paint", "Assemble chassis", "Decals and weathering", "Final clear coat"];

function BuildLogDemo() {
  const [status, setStatus] = useState("in-progress");
  const current = buildStatuses.find((s) => s.id === status) ?? buildStatuses[1];
  const doneCount = Math.round((current.progress / 100) * buildSteps.length);

  return (
    <DemoShell
      label="Model kit build log"
      hint="Change the build status to see progress and the checklist update."
    >
      <div className="flex flex-wrap gap-2">
        {buildStatuses.map((item) => {
          const active = item.id === status;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setStatus(item.id)}
              aria-pressed={active}
              className={cn(
                "rounded-full border px-3 py-1.5 font-display text-[11.5px] font-bold transition-all duration-300",
                active
                  ? "border-navy bg-navy text-white"
                  : "border-hairline bg-white text-slateink hover:border-navy/20 hover:text-navy"
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-center gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[14px] bg-ice/40">
          <Image
            src={media.plastic}
            alt=""
            fittingType="fill"
            loading="lazy"
            className="absolute inset-0 h-full w-full"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-3">
            <p className="truncate font-display text-[13px] font-bold text-navy">
              Spitfire Mk IX · 1:48
            </p>
            <span className="font-mono text-[11px] text-slateink">{current.progress}%</span>
          </div>
          <div className="mt-2 h-[6px] w-full overflow-hidden rounded-full bg-studio">
            <motion.div
              animate={{ width: `${current.progress}%` }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="h-full rounded-full bg-tangerine"
            />
          </div>
        </div>
      </div>

      <ul className="mt-4 space-y-2">
        {buildSteps.map((step, i) => {
          const done = i < doneCount;
          return (
            <li key={step} className="flex items-center gap-2.5 text-[12.5px]">
              <span
                className={cn(
                  "grid h-4 w-4 place-items-center rounded-full border transition-colors duration-300",
                  done
                    ? "border-tangerine bg-tangerine text-navy"
                    : "border-hairline bg-white text-transparent"
                )}
              >
                <Check className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
              <span className={done ? "text-navy" : "text-slateink"}>{step}</span>
            </li>
          );
        })}
      </ul>
    </DemoShell>
  );
}

const searchModels = [
  { id: "1", name: "911 Carrera RS", maker: "Schuco · 1:18", code: "450039800", category: "Diecast", img: media.diecast },
  { id: "2", name: "Spitfire Mk IX", maker: "Corgi · 1:72", code: "AA99110", category: "Aircraft", img: media.aircraft },
  { id: "3", name: "Café Racer 900", maker: "Welly · 1:12", code: "WK-1189", category: "Diecast", img: media.motorcycle },
  { id: "4", name: "Class 52 Diesel", maker: "Bachmann · 1:76", code: "32-030", category: "Kits", img: media.train },
  { id: "5", name: "Spitfire Starter Kit", maker: "Airfix · 1:72", code: "A55001", category: "Kits", img: media.plastic },
];

function SearchDemo() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return searchModels.filter(
      (model) =>
        (category === "All" || model.category === category) &&
        (!q || `${model.name} ${model.maker} ${model.code}`.toLowerCase().includes(q))
    );
  }, [query, category]);

  return (
    <DemoShell
      label="Search and filters"
      hint="Type a name, maker or product code and narrow by category."
    >
      <label htmlFor="feature-search" className="sr-only">
        Search sample models
      </label>
      <div className="flex items-center gap-2 rounded-[12px] border border-hairline bg-studio px-3.5 py-2.5 focus-within:border-navy/30">
        <Search className="h-4 w-4 shrink-0 text-slateink" />
        <input
          id="feature-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try “Spitfire” or “450039800”"
          className="w-full bg-transparent text-[13px] text-navy placeholder:text-slateink focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="shrink-0 font-mono text-[9px] uppercase tracking-[0.1em] text-slateink hover:text-navy"
          >
            Clear
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {["All", "Diecast", "Aircraft", "Kits"].map((chip) => {
          const active = category === chip;
          return (
            <button
              key={chip}
              type="button"
              onClick={() => setCategory(chip)}
              aria-pressed={active}
              className={cn(
                "rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors",
                active
                  ? "border-navy bg-navy text-white"
                  : "border-hairline bg-white text-slateink hover:border-navy/20 hover:text-navy"
              )}
            >
              {chip}
            </button>
          );
        })}
      </div>

      <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-slateink">
        {filtered.length} {filtered.length === 1 ? "match" : "matches"}
      </p>

      <ul className="mt-2 space-y-2">
        <AnimatePresence initial={false}>
          {filtered.map((model) => (
            <motion.li
              key={model.id}
              layout
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-3 rounded-[12px] border border-hairline bg-white p-2"
            >
              <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-ice/40">
                <Image
                  src={model.img}
                  alt=""
                  fittingType="fill"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-[12.5px] font-bold text-navy">
                  {model.name}
                </p>
                <p className="truncate font-mono text-[9px] uppercase tracking-[0.08em] text-slateink">
                  {model.maker} · {model.code}
                </p>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {filtered.length === 0 && (
        <div className="mt-2 rounded-[12px] border border-dashed border-hairline px-4 py-6 text-center text-[12.5px] text-slateink">
          No models match that search. Try another name or code.
        </div>
      )}
    </DemoShell>
  );
}

const demos = {
  collection: CollectionDemo,
  record: RecordDemo,
  wishlist: WishlistDemo,
  stats: StatsDemo,
  build: BuildLogDemo,
  search: SearchDemo,
};

export default function FeatureDemo({ type }) {
  const Demo = demos[type] ?? CollectionDemo;
  return <Demo />;
}
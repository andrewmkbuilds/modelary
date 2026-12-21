function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function DocPage({ sections, updated }) {
  const items = sections.map((section) => ({ ...section, id: slugify(section.title) }));

  return (
    <div className="shell max-w-[1120px] py-12 sm:py-20">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slateink">
        Last updated {updated}
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-3">
          <nav aria-label="On this page" className="lg:sticky lg:top-28">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slateink">
              On this page
            </p>
            <ol className="mt-3 hidden max-h-[66vh] space-y-1 overflow-y-auto pr-2 no-scrollbar lg:block">
              {items.map((section, i) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="group flex gap-2.5 rounded-lg px-2 py-1.5 text-[13.5px] leading-[1.45] text-slateink transition-colors hover:bg-studio hover:text-navy"
                  >
                    <span className="font-mono text-[10px] text-slateink transition-colors group-hover:text-tangerine">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{section.title}</span>
                  </a>
                </li>
              ))}
            </ol>
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar lg:hidden">
              {items.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="shrink-0 rounded-full border border-hairline bg-white px-3 py-1.5 font-mono text-[9.5px] uppercase tracking-[0.1em] text-navy transition-colors hover:border-navy/25"
                >
                  {section.title}
                </a>
              ))}
            </div>
          </nav>
        </aside>

        <div className="space-y-12 lg:col-span-9">
          {items.map((section, index) => (
            <section key={section.id} id={section.id} className="scroll-mt-28">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] tracking-[0.18em] text-slateink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-[22px] font-bold tracking-[-0.02em] text-navy">
                  {section.title}
                </h2>
              </div>
              <div className="mt-4 space-y-4 border-l border-hairline pl-5 sm:pl-6">
                {section.body?.map((paragraph, i) => (
                  <p key={i} className="text-[15.5px] leading-[1.75] text-slateink">
                    {paragraph}
                  </p>
                ))}
                {section.list && (
                  <ul className="space-y-2.5">
                    {section.list.map((item, i) => (
                      <li
                        key={i}
                        className="flex gap-2.5 text-[15.5px] leading-[1.7] text-slateink"
                      >
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-tangerine" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
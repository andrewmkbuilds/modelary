export default function DocPage({ sections, updated }) {
  return (
    <div className="shell max-w-[820px] py-14 sm:py-20">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-slateink">
        Last updated {updated}
      </p>

      <div className="mt-10 space-y-12">
        {sections.map((section, index) => (
          <section key={section.title} className="scroll-mt-28">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] tracking-[0.18em] text-slateink">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-navy">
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
                    <li key={i} className="flex gap-2.5 text-[15.5px] leading-[1.7] text-slateink">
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
  );
}
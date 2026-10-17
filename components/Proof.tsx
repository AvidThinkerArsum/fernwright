import { SITE } from "@/lib/site";

/** Sample track record: the claims a homeowner checks first, each tagged as demo content. */
const STATS = [
  { figure: "38 of 40", label: "Recent projects invoiced at the signed price" },
  { figure: "$0", label: "Median variance, drawing to invoice" },
  { figure: "4.9 / 5", label: "From 63 Google reviews" },
];

/** Right under the hero: the record, one client's words, and where to check both. */
export function Proof() {
  // A different client from the A-104 reviews, so the page never repeats a quote.
  const r = {
    quote: `We sent the brief on a Sunday night. ${SITE.showConceptBanner ? "An owner" : SITE.principals[1].name.split(" ")[0]} called Monday morning and told us our number was realistic for a kitchen, and what it wouldn’t cover. Nobody else had.`,
    name: "Erin",
    town: "Bothell",
    project: "Kitchen, 2025",
  };
  return (
    <section aria-labelledby="proof-title" className="paper border-b border-graphite/20">
      <div className="mx-auto grid max-w-[1320px] gap-8 px-4 py-12 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-16">
        <div className="lg:col-span-7">
          <h2 id="proof-title" className="mono flex flex-wrap items-center gap-2 text-[10px] text-graphite/60">
            The record, not the pitch
            <span className="rounded-[2px] border border-graphite/35 px-1.5 py-0.5 text-[8.5px] tracking-[0.12em]">Sample figures</span>
          </h2>
          <dl className="mt-5 grid grid-cols-3 border-t border-graphite/30">
            {STATS.map((s) => (
              <div key={s.label} className="flex min-w-0 flex-col border-r border-graphite/20 px-3 py-4 first:pl-0 last:border-r-0 sm:px-5">
                <dt className="order-2 mt-1.5 text-[12px] leading-snug text-graphite/70 sm:text-[13.5px]">{s.label}</dt>
                <dd className="mono order-1 whitespace-nowrap text-[clamp(1.2rem,5.6vw,2.5rem)] font-medium leading-none tracking-[-0.02em]">{s.figure}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="border-l-2 border-fir pl-5 lg:col-span-5 lg:self-end">
          <blockquote className="display text-[clamp(1.35rem,2.2vw,1.65rem)] leading-[1.22] tracking-[-0.01em]">&ldquo;{r.quote}&rdquo;</blockquote>
          <figcaption className="mono mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px]">
            <span className="font-medium">
              {r.name} · {r.town}
            </span>
            <span className="text-graphite/55">{r.project}</span>
            <span className="rounded-[2px] border border-graphite/35 px-1.5 py-0.5 text-[8.5px] tracking-[0.12em] text-graphite/60">Sample review</span>
          </figcaption>
          <a href="#license" className="focus-ring mono mt-2 inline-flex min-h-[44px] items-center gap-1.5 text-[10.5px] underline decoration-graphite/30 underline-offset-4">
            More reviews and our license <span aria-hidden>↓</span>
          </a>
        </figure>
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import type { PortfolioImage, Project } from "@/types/portfolio";
import { ArtImage } from "./ArtImage";
import { Reveal } from "./Reveal";

function Block({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <Reveal className="avoid-break grid gap-6 border-t border-ink pt-6 md:grid-cols-12 md:gap-10 print:grid-cols-12 print:gap-6">
      <h3 className="md:col-span-4 print:col-span-4">
        <span className="mr-3 font-serif text-2xl italic text-accent">{n}</span>
        <span className="text-2xl font-semibold tracking-tight">{title}</span>
      </h3>
      <div className="md:col-span-8 print:col-span-8">{children}</div>
    </Reveal>
  );
}

function Detail({ image, aspect }: { image: PortfolioImage; aspect: string }) {
  return (
    <figure className="avoid-break">
      <div className={`${aspect} overflow-hidden rounded-xl bg-paper-2`}>
        <ArtImage image={image} sizes="(min-width: 768px) 45vw, 100vw" />
      </div>
      {image.caption && <figcaption className="mt-3 text-sm text-muted">{image.caption}</figcaption>}
    </figure>
  );
}

export function ProjectDetail({ project: p, headingLevel = 1 }: { project: Project; headingLevel?: 1 | 2 }) {
  const Heading = headingLevel === 1 ? "h1" : "h2";
  const meta = [
    ["Client", p.client],
    ["Category", p.category],
    ["Year", p.year],
    ["Tools", p.tools.join(", ")],
  ];
  // Portrait artwork at full width would be taller than the screen/page, so cap its width.
  // Section numbers count up, so an optional section (story) does not leave a gap.
  let section = 0;
  const n = () => String(++section).padStart(2, "0");
  const fit = p.cover.height > p.cover.width ? "mx-auto max-w-xl print:max-w-[100mm]" : "";

  return (
    <article className="px-6 md:px-12">
      <div className="print-page pt-28 pb-12 md:pt-36 print:pb-6">
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">Project {p.number} — {p.category}</p>
          <Heading className="mt-4 text-[clamp(3.5rem,10vw,9rem)] font-extrabold leading-[0.88] tracking-[-0.04em]">
            {p.title}
            <span className="text-accent">.</span>
          </Heading>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4 print:grid-cols-4">
            {meta.map(([k, v]) => (
              <div key={k}>
                <dt className="text-[0.7rem] uppercase tracking-[0.18em] text-muted">{k}</dt>
                <dd className="mt-1 font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal delay={0.15} className="mt-12">
          <figure className={`overflow-hidden rounded-2xl ${fit}`}>
            <ArtImage image={p.cover} sizes="100vw" priority />
          </figure>
        </Reveal>
        <div className="mt-16 space-y-16 print:mt-10 print:space-y-10">
          <Block n={n()} title="Project Overview">
            <div className="space-y-4 text-lg leading-relaxed">
              {p.overview.map((t, i) => (
                <p key={i} className={i ? "text-muted" : ""}>
                  {t}
                </p>
              ))}
            </div>
          </Block>
          <Block n={n()} title="Design Objectives">
            <ol className="grid gap-4 sm:grid-cols-3">
              {p.objectives.map((o, i) => (
                <li key={i} className="rounded-2xl bg-ink p-5 text-paper">
                  <span className="font-serif text-3xl italic text-sun">0{i + 1}</span>
                  <p className="mt-3 leading-snug">{o}</p>
                </li>
              ))}
            </ol>
          </Block>
        </div>
      </div>

      <section className="print-page space-y-16 pb-12 print:space-y-10">
        <Block n={n()} title="Creative Concept">
          <div className="space-y-4 text-lg leading-relaxed">
            {p.concept.map((t, i) => (
              <p key={i} className={i ? "text-muted" : "font-medium"}>
                {t}
              </p>
            ))}
          </div>
          <ul className="avoid-break mt-8 grid grid-cols-5 gap-2" aria-label="Colour palette">
            {p.palette.map((s) => (
              <li key={s.hex}>
                <span className="block aspect-[3/4] rounded-lg" style={{ backgroundColor: s.hex }} />
                <span className="mt-2 block text-xs font-medium leading-tight">{s.name}</span>
                <span className="block font-mono text-[0.7rem] text-muted">{s.hex}</span>
              </li>
            ))}
          </ul>
        </Block>
        <Reveal className="grid gap-6 md:grid-cols-2 print:grid-cols-2">
          {p.conceptImages.map((img) => (
            <Detail key={img.alt} image={img} aspect="aspect-square" />
          ))}
        </Reveal>

        {p.story && (
          <>
            <Block n={n()} title="The Story">
              <p className="text-lg leading-relaxed text-muted">Read the book spread by spread — each picture is paired with a short retelling of that moment.</p>
            </Block>
            <ol className="space-y-14 print:grid print:grid-cols-2 print:gap-x-6 print:gap-y-5 print:space-y-0">
              {p.story.map((s, i) => (
                <li key={s.image.src} className="avoid-break">
                  <Reveal>
                    <figure>
                      <div className="overflow-hidden rounded-xl bg-paper-2">
                        <ArtImage image={s.image} sizes="(min-width: 768px) 90vw, 100vw" />
                      </div>
                      <figcaption className="mt-4 grid gap-2 md:grid-cols-12 md:gap-10 print:mt-2 print:block">
                        <span className="font-serif text-2xl italic text-accent md:col-span-4 print:text-lg">Spread {String(i + 1).padStart(2, "0")}</span>
                        <p className="leading-relaxed md:col-span-8 print:text-xs print:leading-snug">{s.text}</p>
                      </figcaption>
                    </figure>
                  </Reveal>
                </li>
              ))}
            </ol>
          </>
        )}

        <Block n={n()} title="Design Process">
          <ol className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {p.process.map((s, i) => (
              <li key={s.title} className="border-t border-line pt-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted">Step {i + 1}</p>
                <p className="mt-1 text-lg font-semibold">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Block>
        <Reveal className="grid gap-6 md:grid-cols-3 print:grid-cols-3">
          {p.processImages.map((img) => (
            <Detail key={img.alt} image={img} aspect="aspect-[4/3]" />
          ))}
        </Reveal>
      </section>

      <section className="print-page space-y-12 pb-24 print:space-y-8">
        <Block n={n()} title="Final Design">
          <p className="text-lg leading-relaxed">{p.finalNote}</p>
        </Block>
        <Reveal>
          <figure className="avoid-break -mx-6 bg-ink p-6 md:-mx-12 md:p-12 print:mx-0 print:rounded-2xl">
            <div className={fit}>
              <ArtImage image={p.cover} sizes="100vw" className="rounded-lg" />
            </div>
            <figcaption className="mt-4 flex justify-between text-sm text-paper/70">
              <span>{p.title} — final artwork</span>
              <span>{p.year}</span>
            </figcaption>
          </figure>
        </Reveal>
        <Block n={n()} title="Tools Used">
          <ul className="flex flex-wrap gap-3">
            {p.tools.map((t) => (
              <li key={t} className="rounded-full bg-accent px-5 py-2 font-medium text-white">
                {t}
              </li>
            ))}
          </ul>
        </Block>
      </section>
    </article>
  );
}

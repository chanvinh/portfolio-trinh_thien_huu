import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ArtImage } from "./ArtImage";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function SelectedWorks() {
  return (
    <Section
      id="works"
      index="04"
      label="Selected Works"
      title={
        <>
          Selected <span className="font-serif font-normal italic">works</span>
        </>
      }
    >
      <ul className="grid gap-x-8 gap-y-16 md:grid-cols-2 print:grid-cols-2 print:gap-y-8">
        {projects.map((p, i) => (
          <li key={p.slug} className={i === 0 ? "md:col-span-2 print:col-span-1" : ""}>
            <Reveal className="avoid-break">
              <Link href={`/works/${p.slug}`} className="group block" aria-label={`View project: ${p.title}`}>
                <div className="overflow-hidden rounded-2xl bg-paper-2">
                  {/* Equal 3:2 frames keep side-by-side projects level without cropping the art; the full-width first project keeps its own shape on screen. */}
                  <div className={`transition-transform duration-700 ease-editorial group-hover:scale-[1.03] ${i === 0 ? "print:aspect-[3/2]" : "aspect-[3/2]"}`}>
                    <ArtImage image={p.cover} sizes="(min-width: 768px) 90vw, 100vw" className={i === 0 ? "print:h-full print:object-contain" : "h-full object-contain"} />
                  </div>
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-12 md:items-start print:grid-cols-[auto_1fr] print:gap-x-3">
                  <span className="font-serif text-5xl italic leading-none text-accent md:col-span-1 print:col-span-1">{p.number}</span>
                  <div className="md:col-span-6 print:col-span-1">
                    <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">{p.title}</h3>
                    <p className="mt-1 text-sm uppercase tracking-[0.16em] text-muted">
                      {p.category} · {p.year}
                    </p>
                  </div>
                  <p className="text-muted md:col-span-4 print:col-span-2">{p.summary}</p>
                  <span className="hidden justify-end md:col-span-1 md:flex print:hidden">
                    <span className="flex size-12 items-center justify-center rounded-full border border-ink transition-all duration-300 group-hover:rotate-45 group-hover:bg-ink group-hover:text-paper">
                      <ArrowUpRight className="size-5" aria-hidden />
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

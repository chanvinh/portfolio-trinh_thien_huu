import Image from "next/image";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      label="Experience & Education"
      title={
        <>
          Work <span className="font-serif font-normal italic">experience</span>
        </>
      }
    >
      <ol className="space-y-10 print:space-y-6">
        {profile.experience.map((e, i) => (
          <li key={e.company}>
            <Reveal className="avoid-break grid gap-6 border-t border-ink pt-6 md:grid-cols-12 md:gap-10 print:grid-cols-12 print:gap-6">
              <div className="md:col-span-4 print:col-span-4">
                <span className="font-serif text-4xl italic text-accent">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight">{e.company}</h3>
                <p className="mt-1 font-medium">{e.role}</p>
                <p className="mt-3 text-sm text-muted">{e.period}</p>
                <p className="text-sm text-muted">{e.place}</p>
              </div>
              <div className="md:col-span-8 print:col-span-8">
                <ul className="space-y-3">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-lg leading-relaxed">
                      <span aria-hidden className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 rounded-2xl bg-paper-2 p-5 text-sm leading-relaxed">
                  <span className="mb-1 block text-[0.7rem] font-medium uppercase tracking-[0.18em] text-muted">
                    Relevance to design
                  </span>
                  {e.relevance}
                </p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="avoid-break mt-16 print:mt-10">
        <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted">Education</h3>
        <ol className="divide-y divide-line border-y border-line">
          {profile.education.map((b) => (
            <li key={b.title} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <span className="text-sm text-muted">{b.period}</span>
              <div>
                <p className="font-semibold">{b.title}</p>
                <p className="text-sm text-muted">{b.place}</p>
                <p className="mt-1 text-sm leading-relaxed">{b.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal className="avoid-break mt-16 print:mt-8">
        <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted">Certificates</h3>
        <ul className="grid gap-6 sm:grid-cols-2 print:grid-cols-1">
          {/* print: small image beside the text so it fits under Education on the same page */}
          {profile.certificates.map((c) => (
            <li key={c.title} className="print:grid print:grid-cols-[14rem_1fr] print:items-center print:gap-6">
              <a href={c.pdf} target="_blank" rel="noopener noreferrer" className="group block">
                <Image
                  src={c.image}
                  alt={`Certificate: ${c.title}`}
                  width={2339}
                  height={1654}
                  sizes="(min-width: 640px) 45vw, 90vw"
                  className="w-full rounded-xl border border-line transition-opacity group-hover:opacity-90"
                />
              </a>
              <div>
                <p className="mt-3 font-semibold print:mt-0">{c.title}</p>
                <p className="text-sm text-muted">
                  {c.issuer} · {c.date}
                </p>
                <p className="mt-1 text-sm leading-relaxed">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

import { designTools, practice, strengths, supportTools } from "@/data/skills";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      label="Skills & Tools"
      title={
        <>
          Skills <span className="font-serif font-normal italic">&amp;</span> tools
        </>
      }
    >
      <div className="grid gap-12 md:grid-cols-12 print:grid-cols-12 print:gap-8">
        <Reveal className="avoid-break md:col-span-5 print:col-span-5">
          <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted">Design software</h3>
          <ul className="space-y-4">
            {designTools.map((t) => (
              <li key={t.name} className="flex items-center gap-5 rounded-2xl bg-ink p-5 text-paper">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-accent text-xl font-bold">
                  {t.short}
                </span>
                <span>
                  <span className="block text-lg font-semibold">{t.name}</span>
                  <span className="text-sm text-paper/70">{t.note}</span>
                </span>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted">Supporting tools</h3>
          <ul className="flex flex-wrap gap-2">
            {supportTools.map((t) => (
              <li key={t} className="rounded-full border border-line px-4 py-1.5 text-sm">
                {t}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="md:col-span-7 print:col-span-7">
          <Reveal className="avoid-break">
            <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted">Areas of practice</h3>
            <ol className="border-t border-ink">
              {practice.map((p, i) => (
                <li key={p.title} className="group grid grid-cols-[3rem_1fr] gap-4 border-b border-line py-4 transition-colors hover:bg-paper-2">
                  <span className="font-serif text-2xl italic text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block text-xl font-semibold tracking-tight">{p.title}</span>
                    <span className="text-sm text-muted">{p.text}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>

      <Reveal className="avoid-break mt-16">
        <h3 className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-muted">Transferable strengths</h3>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 print:grid-cols-4">
          {strengths.map((s) => (
            <li key={s.title} className="rounded-2xl border border-line p-5">
              <span className="block font-semibold">{s.title}</span>
              <span className="mt-1 block text-sm text-muted">{s.text}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}

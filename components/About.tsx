import Image from "next/image";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function About() {
  const { application } = profile;
  return (
    <Section
      id="about"
      index="01"
      label="About Me"
      title={
        <>
          About <span className="font-serif font-normal italic">me</span>
        </>
      }
    >
      <div className="grid gap-12 md:grid-cols-12 md:gap-10 print:grid-cols-12 print:gap-8">
        <Reveal className="md:col-span-4 print:col-span-4">
          <figure>
            <div className="relative mx-auto aspect-[4/5] max-w-xs overflow-hidden rounded-t-full bg-paper-2 md:max-w-none">
              <Image
                src="/images/avatar.jpeg"
                alt="Portrait of Trinh Thien Huu"
                fill
                sizes="(min-width: 768px) 30vw, 80vw"
                className="scale-[1.06] object-cover object-top"
              />
            </div>
            <figcaption className="mt-4 text-sm">
              <span className="block text-2xl font-semibold tracking-tight">{profile.nativeName}</span>
              <span className="text-muted">
                Born {profile.dateOfBirth} · {profile.location}
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="space-y-12 md:col-span-8 print:col-span-8 print:space-y-8">
          <Reveal className="space-y-5 text-lg leading-relaxed md:text-xl print:space-y-3">
            {profile.intro.map((p, i) => (
              <p key={i} className={i === 0 ? "text-2xl font-medium leading-snug md:text-3xl" : "text-muted"}>
                {p.split(/\*\*(.+?)\*\*/).map((part, j) =>
                  j % 2 ? <strong key={j} className={i === 0 ? "font-semibold text-accent" : "font-semibold text-ink"}>{part}</strong> : part,
                )}
              </p>
            ))}
          </Reveal>

          <Reveal className="avoid-break grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
            {[
              ["Applying to", application.university],
              ["Department", application.department],
              ["Program", application.program],
            ].map(([k, v]) => (
              <div key={k} className="bg-paper p-5">
                <p className="text-[0.7rem] uppercase tracking-[0.18em] text-muted">{k}</p>
                <p className="mt-2 text-sm font-medium leading-snug">{v}</p>
              </div>
            ))}
          </Reveal>

          <Reveal className="avoid-break">
            <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-muted">Design interests</h3>
            <ul className="flex flex-wrap gap-2">
              {profile.interests.map((it) => (
                <li key={it} className="rounded-full border border-ink px-4 py-1.5 text-sm">
                  {it}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <Reveal className="avoid-break mt-16 md:mt-24 print:mt-5">
        <blockquote className="relative border-l-4 border-accent pl-6 md:pl-10">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-muted">Creative philosophy</p>
          <p className="max-w-4xl font-serif text-3xl leading-tight md:text-5xl print:text-2xl">“{profile.philosophy}”</p>
        </blockquote>
      </Reveal>
    </Section>
  );
}

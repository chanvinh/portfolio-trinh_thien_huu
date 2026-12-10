import { Mail, Phone, ArrowUp } from "lucide-react";
import { profile } from "@/data/profile";
import { PdfButton } from "./PdfButton";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <footer id="contact" className="print-page print-fill relative flex min-h-svh flex-col overflow-hidden bg-ink px-6 pt-24 pb-10 text-paper md:px-12">
      <div aria-hidden className="pointer-events-none absolute -bottom-[20vw] -left-[10vw] aspect-square w-[50vw] rounded-full bg-accent" />
      <div aria-hidden className="pointer-events-none absolute right-[8vw] top-[12%] aspect-square w-[8vw] rotate-12 bg-sun" />

      <Reveal className="relative z-10 flex flex-1 flex-col justify-center">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-paper/60">(06) — Contact</p>
        <p className="mt-6 font-serif text-4xl italic md:text-6xl">Thank you for viewing.</p>
        <h2 className="mt-4 text-[clamp(3.5rem,12vw,11rem)] font-extrabold leading-[0.85] tracking-[-0.05em]">
          TRINH
          <br />
          THIEN HUU<span className="text-accent">.</span>
        </h2>
        <p className="mt-6 text-xl font-medium md:text-2xl">Creative Design Portfolio</p>
        <p className="mt-2 max-w-2xl text-paper/70">
          National Taichung University of Science and Technology
          <br />
          Department of Commercial Design
        </p>
      </Reveal>

      <div className="relative z-10 mt-16 flex flex-col gap-8 border-t border-paper/20 pt-8 md:flex-row md:items-end md:justify-between">
        <ul className="space-y-3 text-lg">
          <li>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-3 transition-colors hover:text-sun">
              <Mail className="size-5" aria-hidden /> {profile.email}
            </a>
          </li>
          <li>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-3 transition-colors hover:text-sun">
              <Phone className="size-5" aria-hidden /> {profile.phone}
            </a>
          </li>
        </ul>
        <div className="flex items-center gap-3 print:hidden">
          <PdfButton variant="light" />
          <a href="#top" aria-label="Back to top" className="flex size-11 items-center justify-center rounded-full border border-paper/40 transition-colors hover:bg-paper hover:text-ink">
            <ArrowUp className="size-4" aria-hidden />
          </a>
        </div>
        <p className="hidden text-sm text-paper/60 print:block">© 2026 Trinh Thien Huu</p>
      </div>
    </footer>
  );
}

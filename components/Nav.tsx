import Link from "next/link";
import { PdfButton } from "./PdfButton";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#skills", label: "Skills" },
  { href: "/#experience", label: "Experience" },
  { href: "/#works", label: "Works" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-paper/80 backdrop-blur-md print:hidden">
      <nav aria-label="Main" className="flex h-16 items-center justify-between gap-6 px-6 md:px-12">
        <Link href="/" className="text-sm font-semibold tracking-tight">
          Trinh Thien Huu<span className="text-accent">.</span>
        </Link>
        <ul className="hidden items-center gap-8 text-sm text-muted md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition-colors hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <PdfButton className="max-sm:px-4 max-sm:text-xs" />
      </nav>
    </header>
  );
}

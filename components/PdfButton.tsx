import { Download } from "lucide-react";
import { PDF_PATH } from "@/data/profile";

export function PdfButton({ variant = "dark", className = "" }: { variant?: "dark" | "light"; className?: string }) {
  const tone =
    variant === "dark"
      ? "bg-ink text-paper hover:bg-accent"
      : "bg-paper text-ink hover:bg-accent hover:text-white";
  return (
    <a
      href={PDF_PATH}
      download
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 print:hidden ${tone} ${className}`}
    >
      <Download aria-hidden className="size-4" />
      <span className="sm:hidden">PDF</span>
      <span className="max-sm:sr-only">Download Portfolio PDF</span>
    </a>
  );
}

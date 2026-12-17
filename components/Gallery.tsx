import { gallery } from "@/data/gallery";
import { ArtImage } from "./ArtImage";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Gallery() {
  if (gallery.length === 0) return null;
  return (
    <Section
      id="gallery"
      index="05"
      label="Creative Gallery"
      title={
        <>
          Creative <span className="font-serif font-normal italic">gallery</span>
        </>
      }
    >
      <ul className="columns-1 gap-6 md:columns-2 print:columns-2 [&>li]:mb-6">
        {gallery.map((item, i) => (
          <li key={item.image.src + i} className={`break-inside-avoid ${gallery.length === 1 ? "md:[column-span:all]" : ""}`}>
            <Reveal delay={(i % 2) * 0.1}>
              <figure className="group">
                <div className="overflow-hidden rounded-2xl bg-paper-2">
                  <div className="transition-transform duration-700 ease-editorial group-hover:scale-[1.03]">
                    <ArtImage image={item.image} sizes="(min-width: 768px) 50vw, 100vw" />
                  </div>
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm">
                  <span className="font-medium">{item.title}</span>
                  <span className="shrink-0 text-muted">
                    {item.category} · {item.year}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

import Image from "next/image";
import type { PortfolioImage } from "@/types/portfolio";

/** Shows an artwork either whole or as a CSS-zoomed detail (`crop`). Parent sets the box size. */
export function ArtImage({
  image,
  sizes,
  priority = false,
  className = "",
}: {
  image: PortfolioImage;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!image.crop) {
    return (
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        quality={90}
        className={`h-auto w-full ${className}`}
      />
    );
  }
  const { x, y, zoom } = image.crop;
  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        quality={90}
        className="object-cover"
        style={{ objectPosition: `${x}% ${y}%`, transform: `scale(${zoom})`, transformOrigin: `${x}% ${y}%` }}
      />
    </div>
  );
}

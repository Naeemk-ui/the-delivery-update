import Image from "next/image";

export default function MarketPhoto({
  name,
  alt,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  preload = false,
}: {
  name: string;
  alt: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={`/images/interiors/${name}.webp`}
      alt={alt}
      width={960}
      height={640}
      sizes={sizes}
      preload={preload}
      className={`market-photo ${className}`}
    />
  );
}

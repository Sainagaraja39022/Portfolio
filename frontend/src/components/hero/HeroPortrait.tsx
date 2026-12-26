import Image from "next/image";

export function HeroPortrait() {
  return (
    <div className="cinematic-portrait">
      <Image
        alt="Sai Naga Raja"
        className="cinematic-portrait-image"
        fill
        priority
        sizes="(max-width: 900px) min(88vw, 480px), 50vw"
        src="/images/hero-portrait-hoodie.webp"
      />
    </div>
  );
}

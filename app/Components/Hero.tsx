import Image from "next/image";

export default function Hero() {
  return (
    <section id="inicio" className="bg-white">
      <Image
        src="/aiko-banner.png"
        alt="Aiko Market productos importados"
        width={1600}
        height={900}
        className="w-full h-auto object-cover"
        priority
      />
    </section>
  );
}
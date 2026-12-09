import Image from "next/image";

import Container from "@/components/ui/Container";
import Subtitle from "@/components/ui/Subtitle";
import { contactHero } from "@/data/contact";

export default function ContactHero() {
  return (
    <section className="relative isolate overflow-hidden bg-ink text-white">
      <Image
        src={contactHero.image}
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover object-[50%_70%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-r from-black/85 via-black/60 to-black/25"
      />

      <Container className="py-12 md:py-14">
        <Subtitle withLine className="text-white/80">
          {contactHero.subtitle}
        </Subtitle>

        <h1 className="mt-6 max-w-xl text-[40px] leading-[1.1] font-extrabold sm:text-5xl lg:text-[56px]">
          {contactHero.title}
        </h1>

        <p className="mt-8 max-w-[480px] text-base leading-normal font-light text-white/85 sm:text-lg">
          {contactHero.description}
        </p>
      </Container>
    </section>
  );
}

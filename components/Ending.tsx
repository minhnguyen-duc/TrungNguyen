import Image from "next/image";
import { Container } from "@/components/Container";

export function Ending() {
  return (
    <section aria-label="Kết" className="py-24 text-center">
      <Container className="flex max-w-xl flex-col items-center">
        <div className="relative aspect-[3/4] w-full max-w-xs overflow-hidden rounded-xl">
          <Image
            src="/gallery/new-year-2027.svg"
            alt="Pháo hoa nở, hiện ra cô gái tươi cười pha cà phê, wishing you lots of success 2027"
            unoptimized
            fill
            sizes="320px"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}

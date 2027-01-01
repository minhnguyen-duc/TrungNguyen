import Image from "next/image";
import { Container } from "@/components/Container";

export function Ending() {
  return (
    <section aria-label="Kết" className="py-24 text-center">
      <Container className="flex max-w-xl flex-col items-center">
        <div className="relative aspect-[3/4] w-full max-w-xs overflow-hidden rounded-xl">
          <Image
            src="/gallery/rainy-courtyard.jpg"
            alt="Mưa rơi trên sân vườn nhìn qua cửa kính"
            fill
            sizes="320px"
            className="object-cover"
          />
        </div>
        <p className="mt-10 font-display text-2xl italic text-ink">Tạm biệt, và cảm ơn em.</p>
      </Container>
    </section>
  );
}

import { Hero } from "@/components/Hero";
import { Letter } from "@/components/Letter";
import { Ending } from "@/components/Ending";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main id="main-content">
      <Hero />
      <Letter />
      <Ending />
      <Footer />
    </main>
  );
}

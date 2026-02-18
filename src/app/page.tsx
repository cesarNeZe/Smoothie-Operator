import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";
import { ScrollSequence } from "@/components/ScrollSequence";

export default function Home() {
  return (
    <main className="flex min-h-[300vh] flex-col relative">
      <ScrollSequence />
      <Hero />
      <Features />
      <div className="flex-1"></div> {/* Spacer to allow more scrolling */}
      <Footer />
    </main>
  );
}

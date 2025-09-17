import Image from "next/image";
import Hero from "./components/Hero";
import MarqueeSection from "./components/marquee-section";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeSection />
    </>
  );
}

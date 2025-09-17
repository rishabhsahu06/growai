import Image from "next/image";
import Hero from "./components/Hero";
import MarqueeSection from "./components/marquee-section";
import SuccessStories from "./components/success-stories";

export default function Home() {
  return (
    <>
      <Hero />
      <MarqueeSection />
      <SuccessStories />
    </>
  );
}

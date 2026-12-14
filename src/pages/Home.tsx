import type { Navigate } from "@/types";
import { Hero, Marquee } from "@/sections/Hero";
import { Intro, Values } from "@/sections/Story";
import { CustomCTA, Featured, Seasonal } from "@/sections/Products";
import { FinalCTA, Gallery, Testimonials } from "@/sections/Social";

export default function Home({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <Marquee />
      <Intro onNavigate={onNavigate} />
      <Featured onNavigate={onNavigate} />
      <Seasonal onNavigate={onNavigate} />
      <CustomCTA onNavigate={onNavigate} />
      <Values />
      <Testimonials />
      <Gallery />
      <FinalCTA onNavigate={onNavigate} />
    </>
  );
}

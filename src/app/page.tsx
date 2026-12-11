import { About } from "@/components/sections/about";
import { CtaBand } from "@/components/sections/cta-band";
import { Experience } from "@/components/sections/experience";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { TechStack } from "@/components/sections/tech-stack";
import { Testimonials } from "@/components/sections/testimonials";
import { TrustBar } from "@/components/sections/trust-bar";
import { Work } from "@/components/sections/work";

// No wrapper: <main> in the layout is the only one, and each Section paints its
// own full-bleed surface. Order is the fixed canvas/soft alternation, and it is
// also the header nav's order — a menu that promises a different sequence than
// the scroll delivers reads as broken. Move a section and swap its `surface`
// with the section it traded places with, or two greys end up adjacent.
// TrustBar is the one band that is not a Section: the client logos on black,
// between the white hero and the grey Services. It has no id and no nav link,
// and it takes no part in the canvas/soft alternation.
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <Services />
      <Work />
      <About />
      <TechStack />
      <Experience />
      <Testimonials />
      <Faq />
      <CtaBand />
    </>
  );
}

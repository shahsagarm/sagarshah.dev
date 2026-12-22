import { About } from "@/components/sections/about";
import { CtaBand } from "@/components/sections/cta-band";
import { Experience } from "@/components/sections/experience";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { TechStack } from "@/components/sections/tech-stack";
import { Testimonials } from "@/components/sections/testimonials";
import { Work } from "@/components/sections/work";

// No wrapper: <main> in the layout is the only one. The order here is also the
// header nav's order — a menu that promises a different sequence than the
// scroll delivers reads as broken.
export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Services />
      <About />
      <Testimonials />
      <Experience />
      <TechStack />
      <Faq />
      <CtaBand />
    </>
  );
}

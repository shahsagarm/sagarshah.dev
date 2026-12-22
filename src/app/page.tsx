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

// No wrapper: <main> in the layout is the only one. The order here is also the
// header nav's order — a menu that promises a different sequence than the
// scroll delivers reads as broken.
// TrustBar is the one band that is not a Section: the client logos on black,
// under the products they belong to. It has no id and no nav link.
export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <TrustBar />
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

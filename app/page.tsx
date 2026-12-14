import { Opening } from "@/components/site/opening";
import { Hero } from "@/components/home/hero";
import { ToyTicker } from "@/components/home/toy-race";
import { hero } from "@/data/content";
import { SelectedWork } from "@/components/home/selected-work";
import { Experience } from "@/components/home/experience";
import { About } from "@/components/home/about";
import { Method } from "@/components/home/method";
import { Capabilities } from "@/components/home/capabilities";
import { Recognition } from "@/components/home/recognition";
import { Credentials } from "@/components/home/credentials";
import { Contact } from "@/components/home/contact";

export default function Home() {
  return (
    <>
      <Opening />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ToyTicker items={[...hero.disciplines, "Process improvement", "HR information systems", "Systems analysis"]} />
        <SelectedWork />
        <Experience />
        <About />
        <Method />
        <Capabilities />
        <Recognition />
        <Credentials />
        <Contact />
      </main>
    </>
  );
}

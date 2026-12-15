import { Hero } from "@/components/home/hero";
import { SelectedWork } from "@/components/home/selected-work";
import { Experience } from "@/components/home/experience";
import { About } from "@/components/home/about";
import { Recognition } from "@/components/home/recognition";
import { CredentialsTeaser } from "@/components/f/credentials";
import { Contact } from "@/components/home/contact";

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <SelectedWork />
      <Experience />
      <About />
      <Recognition />
      <CredentialsTeaser />
      <Contact />
    </main>
  );
}

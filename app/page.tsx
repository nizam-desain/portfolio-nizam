import "./signature.css";
import "./signature-extra.css";
import { awards, certificates } from "@/data/content";
import { credentialsTop, decideCaps, paperStages } from "@/data/signature";
import { carHeadings } from "@/data/renders";
import { SignatureHero } from "@/components/signature/hero/hero";
import { SelectedWork } from "@/components/signature/projects/selected-work";
import { Journey } from "@/components/signature/journey/journey";
import { AchievementGallery } from "@/components/signature/achievements/gallery";
import { AboutSection } from "@/components/signature/about/about";
import { CredentialsTop } from "@/components/signature/credentials/credentials-top";
import { SignatureContact } from "@/components/signature/contact/finale";
import { SignatureRuntime } from "@/components/signature/runtime/signature-runtime";

/** Public data the interactions need (certificates are already public images). */
function runtimeData() {
  return {
    decideCaps,
    paperStages,
    carHeadings,
    credentialsTop,
    certificates: certificates.map(({ id, name, issuer, issued, credentialId, verifyUrl, image }) => ({ id, name, issuer, issued, credentialId, verifyUrl, image })),
    awards: awards.map((a) => ({
      id: a.id,
      title: a.title,
      event: a.event,
      organizer: a.organizer,
      date: a.date,
      images: a.images.map((im) => ({ src: im.src, alt: `${im.caption}: ${a.title}, ${a.event}` })),
    })),
  };
}

export default function Home() {
  return (
    <main id="main" tabIndex={-1} className="sig outline-none">
      <SignatureHero />
      <SelectedWork />
      <Journey />
      <AchievementGallery />
      <AboutSection />
      <CredentialsTop />
      <SignatureContact />
      <script type="application/json" id="sig-data" dangerouslySetInnerHTML={{ __html: JSON.stringify(runtimeData()).replace(/</g, "\\u003c") }} />
      <SignatureRuntime />
    </main>
  );
}

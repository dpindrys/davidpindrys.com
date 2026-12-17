import Image from "next/image";
import VinylBelowHero from "./VinylBelowHero";
import { vinylPrototypeSection } from "./vinylBelowHeroData";
import {
  frxFilledBandClass,
  frxSectionBodyClass,
  frxStrategyHeadlineClass,
} from "../frx/frxCaseStudyTypography";

export default function VinylCaseStudyBody() {
  return (
    <>
      <VinylBelowHero />
      <section aria-labelledby="vinyl-source-title" className={`${frxFilledBandClass} mt-12 md:mt-16`}>
        <h2 id="vinyl-source-title" className={frxStrategyHeadlineClass}>How clinicians verify an AI summary</h2>
        <p className={`${frxSectionBodyClass} mt-4 max-w-3xl`}>
          Before Sarah’s visit, a clinician can see that she stopped taking gabapentin.
          That raises a question the medication list alone can’t answer. Why did she stop?
          I linked the summary to the original visit note so the clinician could check the reason
          and return to the overview without losing their place.
        </p>
        <figure className="mt-6">
          <Image src="/images/vinyl/source-note.png" width={1758} height={932}
            sizes="(min-width: 1200px) 1050px, 95vw"
            className="block h-auto w-full rounded-xl border border-black/15"
            alt="Sarah’s timeline with the source note open over the record." />
          <figcaption className={`${frxSectionBodyClass} mt-3 max-w-3xl`}>
            The visit note records why the medication was stopped. Drowsiness was affecting Sarah’s work.
            That detail gives the clinician a starting point for the conversation.
          </figcaption>
        </figure>
        <a href={vinylPrototypeSection.href} className="mt-6 inline-block text-sm font-semibold underline underline-offset-4">
          Explore the Vinyl Health prototype
        </a>
      </section>
    </>
  );
}

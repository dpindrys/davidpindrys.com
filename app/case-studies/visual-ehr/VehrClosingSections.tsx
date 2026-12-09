import {
  frxMetaEyebrowClass,
  frxOutlineCardClass,
  frxSectionBodyClass,
  frxSectionGapClass,
  frxSectionIntroStackClass,
  frxStrategyHeadlineClass,
} from "../frx/frxCaseStudyTypography";
import { vehrNavScrollMtClass } from "./vehrCaseStudyNav";
import { vehrBelowHeroTestimonial } from "./vehrBelowHeroData";
import { vehrOutcomesSection } from "./vehrNarrativeData";

export default function VehrClosingSections() {
  return (
    <section
      id="vehr-nav-outcomes"
      data-vehr-case-study-section=""
      className={`${frxSectionGapClass} ${vehrNavScrollMtClass}`}
      aria-labelledby="vehr-outcomes-heading"
    >
      <p className={frxMetaEyebrowClass}>{vehrOutcomesSection.eyebrow}</p>
      <div className={`${frxSectionIntroStackClass} mt-6 max-w-3xl`}>
        <h2 id="vehr-outcomes-heading" className={frxStrategyHeadlineClass}>
          {vehrOutcomesSection.title}
        </h2>
        {vehrOutcomesSection.body.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 24)} className={frxSectionBodyClass}>
            {paragraph}
          </p>
        ))}
        <p className={`${frxSectionBodyClass} text-black/65`}>
          {vehrOutcomesSection.statusNote}
        </p>
      </div>

      <div className={`${frxOutlineCardClass} mt-8 overflow-hidden bg-white md:mt-10`}>
        <a
          href={vehrOutcomesSection.prototypeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          aria-label="Interactive prototype (opens in new tab)"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="block w-full rounded-lg"
            src={vehrOutcomesSection.prototypeImageSrc}
            alt={vehrOutcomesSection.prototypeImageAlt}
          />
        </a>
      </div>

      <figure className={`${frxOutlineCardClass} mt-8 bg-white/70 md:mt-10`}>
        <blockquote className={frxSectionBodyClass}>
          &ldquo;{vehrBelowHeroTestimonial.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={vehrBelowHeroTestimonial.avatarSrc}
            alt="Dr. Cole Marolf"
            width={52}
            height={52}
            className="h-[52px] w-[52px] shrink-0 rounded-full object-cover"
          />
          <span>
            <span className="block font-sans text-[16px] font-semibold leading-[1.4] text-black">
              {vehrBelowHeroTestimonial.name}
            </span>
            <span className="mt-1 block font-sans text-[14px] leading-[1.4] text-black/65">
              {vehrBelowHeroTestimonial.title}
            </span>
          </span>
        </figcaption>
      </figure>
    </section>
  );
}

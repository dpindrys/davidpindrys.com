import {
  frxOutlineCardClass,
  frxSectionBodyClass,
} from "../frx/frxCaseStudyTypography";
import DellBelowHero from "./DellBelowHero";

const stevenLongTestimonial = {
  quote:
    "David designed previously unavailable Ascension portal workflows (care team/PCP designation, ID card requests, prior auth) and partnered effectively across product, engineering, and data to keep delivery moving.",
  name: "Steven Long",
  title: "Product Manager, Ascension Studio",
  avatarSrc: "/images/steven.png",
} as const;

export default function DellCaseStudyBody() {
  return (
    <>
      <DellBelowHero />
      <figure className={`${frxOutlineCardClass} mt-10 bg-white/70 md:mt-14`}>
        <blockquote className={frxSectionBodyClass}>
          &ldquo;{stevenLongTestimonial.quote}&rdquo;
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={stevenLongTestimonial.avatarSrc}
            alt="Steven Long"
            width={52}
            height={52}
            className="h-[52px] w-[52px] shrink-0 rounded-full object-cover"
          />
          <span>
            <span className="block font-sans text-[16px] font-semibold leading-[1.4] text-black">
              {stevenLongTestimonial.name}
            </span>
            <span className="mt-1 block font-sans text-[14px] leading-[1.4] text-black/65">
              {stevenLongTestimonial.title}
            </span>
          </span>
        </figcaption>
      </figure>
    </>
  );
}

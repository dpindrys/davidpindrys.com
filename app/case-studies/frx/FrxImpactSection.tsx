import {
  frxImpactEvidenceRows,
  frxImpactScale,
  frxImpactSectionIntro,
  frxImpactThemeColors,
  frxOutcomeTestimonials,
  type FrxImpactEvidenceRow,
  type FrxImpactThemeKey,
} from "./frxImpactData";
import {
  bodyClass,
  cardBodyClass,
  cardTitleClass,
} from "../../lib/pageStyles";
import { frxNavScrollMtClass } from "./frxCaseStudyNav";
import {
  frxFilledBandClass,
  frxMetaEyebrowClass,
  frxOutlineCardClass,
  frxSectionBodyClass,
  frxSectionGapClass,
  frxSectionIntroStackClass,
  frxStrategyHeadlineClass,
} from "./frxCaseStudyTypography";

const frxImpactPrimaryBlue = "#2F6B9E";
const frxImpactPrimaryBlueMuted = "#D4E6F3";

const frxImpactRowTitleClass = cardTitleClass;
const frxImpactRowBodyClass = cardBodyClass;
const frxImpactQuoteClass = bodyClass;
const frxImpactAttributionClass =
  "font-sans text-[13px] font-normal uppercase tracking-[0.12em] text-black/70";

const frxImpactRowGridClass =
  "grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-0";

const frxImpactIconCircleClass =
  "flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-full md:h-20 md:w-20";

const frxImpactThemeIconSvgClass = "h-[58%] w-[58%]";

const frxImpactThemeIconScale =
  "translate(16 16) scale(1.4) translate(-16 -16)";

function FrxImpactQuoteMark() {
  return (
    <svg
      width="32"
      height="26"
      viewBox="0 0 40 32"
      fill="none"
      aria-hidden
      className="shrink-0 text-black/70"
    >
      <path
        d="M8 32V18.4C8 11.2 11.2 5.6 18.4 2.4L20.8 6.4C16 8.8 13.6 12 13.6 16H20V32H8ZM28 32V18.4C28 11.2 31.2 5.6 38.4 2.4L40.8 6.4C36 8.8 33.6 12 33.6 16H40V32H28Z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}

function FrxImpactThemeIcon({
  theme,
  accent,
  muted,
}: {
  theme: FrxImpactThemeKey;
  accent: string;
  muted: string;
}) {
  return (
    <div
      className={frxImpactIconCircleClass}
      style={{ backgroundColor: muted }}
      aria-hidden
    >
      <svg viewBox="0 0 32 32" fill="none" className={frxImpactThemeIconSvgClass}>
        <g transform={frxImpactThemeIconScale}>
        {theme === "green" && (
          <>
            <circle
              cx="16"
              cy="16"
              r="10"
              stroke={accent}
              strokeWidth="1.75"
            />
            <path
              d="M16 9v7l5 2.5"
              stroke={accent}
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        {theme === "blue" && (
          <>
            <circle
              cx="16"
              cy="16"
              r="10"
              stroke={accent}
              strokeWidth="1.75"
            />
            <path
              d="M12.5 14.5h.01M19.5 14.5h.01"
              stroke={accent}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M11.5 19c1.75 2.25 3.25 3.25 4.5 3.25s2.75-1 4.5-3.25"
              stroke={accent}
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </>
        )}
        {theme === "slate" && (
          <>
            <rect
              x="8"
              y="8"
              width="16"
              height="16"
              rx="3.5"
              stroke={accent}
              strokeWidth="1.75"
            />
            <path
              d="M12.5 16l2.5 2.5 6-6"
              stroke={accent}
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )}
        </g>
      </svg>
    </div>
  );
}

function FrxImpactClinicsIcon({
  accent,
  muted,
}: {
  accent: string;
  muted: string;
}) {
  return (
    <div
      className={frxImpactIconCircleClass}
      style={{ backgroundColor: muted }}
      aria-hidden
    >
      <svg viewBox="0 0 32 32" fill="none" className={frxImpactThemeIconSvgClass}>
        <g transform="translate(16 16) scale(1.24) translate(-16 -16)">
          <circle cx="8" cy="11.4" r="2.6" fill={accent} />
          <circle cx="24" cy="11.4" r="2.6" fill={accent} />
          <path
            d="M5 24c0-2.7 1.4-4.6 3-4.6s3 1.9 3 4.6M21 24c0-2.7 1.4-4.6 3-4.6s3 1.9 3 4.6"
            stroke={accent}
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <circle cx="16" cy="10.4" r="2.9" fill={accent} />
          <path
            d="M11.2 24.6c0-3.2 2.1-5.4 4.8-5.4s4.8 2.2 4.8 5.4"
            stroke={accent}
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}

function FrxImpactQuoteRow({
  theme,
  headline,
  description,
  quote,
  attribution,
  isLast = false,
}: FrxImpactEvidenceRow & { isLast?: boolean }) {
  const { accent, muted } = frxImpactThemeColors[theme];

  return (
    <article
      className={`${frxImpactRowGridClass} px-5 py-6 md:px-6 md:py-8 ${
        isLast ? "" : "border-b border-black/10"
      }`}
    >
      <div className="flex min-w-0 gap-5 md:gap-6 lg:pr-10">
        <FrxImpactThemeIcon theme={theme} accent={accent} muted={muted} />
        <div className="flex min-w-0 flex-col gap-2 pt-1">
          <h3 className={frxImpactRowTitleClass}>{headline}</h3>
          <p className={frxImpactRowBodyClass}>{description}</p>
        </div>
      </div>

      <figure className="flex min-w-0 flex-col gap-4 border-black/10 lg:border-l lg:pl-10">
        <FrxImpactQuoteMark />
        <blockquote className={frxImpactQuoteClass}>
          &ldquo;{quote}&rdquo;
        </blockquote>
        <figcaption className={frxImpactAttributionClass}>{attribution}</figcaption>
      </figure>
    </article>
  );
}

function FrxImpactScaleRow() {
  return (
    <article
      className={`${frxImpactRowGridClass} rounded-[16px] border border-black/15 bg-[#F4F2EE] px-5 py-6 md:px-6 md:py-8`}
    >
      <div className="flex min-w-0 gap-5 md:gap-6 lg:pr-10">
        <FrxImpactClinicsIcon
          accent={frxImpactPrimaryBlue}
          muted={frxImpactPrimaryBlueMuted}
        />
        <div className="flex min-w-0 flex-col gap-2 pt-1">
          <h3 className={frxImpactRowTitleClass}>{frxImpactScale.headline}</h3>
          <p className={frxImpactRowBodyClass}>{frxImpactScale.description}</p>
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-4 border-black/10 sm:flex-row sm:items-start sm:gap-6 lg:border-l lg:pl-10">
        <p className="shrink-0 font-sans text-[clamp(52px,10vw,80px)] font-medium leading-none tracking-[-0.03em] text-black">
          {frxImpactScale.stat}
        </p>
        <p className={`${bodyClass} max-w-sm pt-1`}>{frxImpactScale.statDetail}</p>
      </div>
    </article>
  );
}

export default function FrxImpactSection() {
  return (
    <section
      className={`${frxSectionGapClass} ${frxFilledBandClass}`}
      aria-labelledby="frx-impact-heading"
    >
      <div
        id="frx-nav-outcomes"
        data-frx-case-study-section=""
        className={frxNavScrollMtClass}
      >
        <header>
          <p className={frxMetaEyebrowClass}>{frxImpactSectionIntro.eyebrow}</p>
          <div className={`${frxSectionIntroStackClass} mt-4 md:mt-5`}>
            <h2 id="frx-impact-heading" className={frxStrategyHeadlineClass}>
              {frxImpactSectionIntro.title}
            </h2>
            <p className={frxSectionBodyClass}>
              {frxImpactSectionIntro.body}
            </p>
          </div>
        </header>

        <div className="mt-8 overflow-hidden rounded-[16px] border border-black/15 bg-[#F4F2EE] md:mt-10">
          {frxImpactEvidenceRows.map((row, index) => (
            <FrxImpactQuoteRow
              key={row.headline}
              {...row}
              isLast={index === frxImpactEvidenceRows.length - 1}
            />
          ))}
        </div>

        <div className="mt-6">
          <FrxImpactScaleRow />
        </div>
      </div>
    </section>
  );
}

export function FrxOutcomeTestimonials() {
  return (
    <div className="mt-8 flex flex-col gap-4 md:mt-10 md:gap-6">
      {frxOutcomeTestimonials.map((item) => (
        <figure key={item.name} className={`${frxOutlineCardClass} bg-white/70`}>
          <blockquote className={frxSectionBodyClass}>
            &ldquo;{item.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.avatarSrc}
              alt={item.name}
              width={52}
              height={52}
              className="h-[52px] w-[52px] shrink-0 rounded-full object-cover"
            />
            <span>
              <span className="block font-sans text-[16px] font-semibold leading-[1.4] text-black">
                {item.name}
              </span>
              <span className="mt-1 block font-sans text-[14px] leading-[1.4] text-black/65">
                {item.title}
              </span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

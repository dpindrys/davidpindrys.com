"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import CaseStudyCardCtas from "./CaseStudyCardCtas";
import CaseStudyCardHeader from "./CaseStudyCardHeader";
import CaseStudyHeroLink from "./CaseStudyHeroLink";
import { DemoPlayOverlay, type DemoCaption } from "./DemoDialog";
import { FloatingColumnsToggle, FloatingPlaybackProvider } from "./FloatingColumns";
import { HeroVideoProvider, HeroVideoToggle } from "./HeroVideo";
import { bodyClass, heroToggleClass } from "../lib/pageStyles";

const workTaglineClass = "mt-1 font-sans text-[15px] leading-[1.4] text-black/70 md:text-[16px]";

const linkedHeroFrameClass =
  "relative aspect-[16/10] w-full select-none overflow-hidden rounded-[12px] border border-black/15 transition-colors duration-300 ease-out group-hover:border-black/30 group-focus-within:border-black/30 motion-reduce:transition-none";

const linkedHeroBgClass =
  "pointer-events-none absolute inset-0 h-full w-full origin-center object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105 motion-reduce:transition-none";

const linkedHeroShotClass =
  "w-[78%] origin-center rounded-[12px] shadow-[0_24px_60px_-20px_rgba(15,40,80,0.35)] transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:scale-[1.045] motion-safe:group-focus-within:-translate-y-1.5 motion-safe:group-focus-within:scale-[1.045] motion-reduce:transition-none";

export function LinkedCaseStudyMedia({ bgSrc, shotSrc }: { bgSrc: string; shotSrc: string }) {
  return (
    <div className={linkedHeroFrameClass}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={bgSrc} alt="" draggable={false} className={linkedHeroBgClass} />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div data-case-study-shot="" className={linkedHeroShotClass}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={shotSrc}
            alt=""
            draggable={false}
            className="block h-auto w-full rounded-[12px]"
            style={{ clipPath: "inset(0 0 0 1px round 12px)" }}
          />
        </div>
      </div>
    </div>
  );
}

export type WorkCard = {
  id: string;
  client: string;
  tagline: string;
  year?: string;
  description: string;
  /** When set, enables the View case study CTA (unless `heroCaseStudyLink`). */
  caseStudyHref?: string;
  /** Whole hero links to `caseStudyHref`; no play-demo overlay or separate CTA. */
  heroCaseStudyLink?: boolean;
  demoVideo?: string;
  demoTitle?: string;
  /** Walkthrough: heading beside play, above captions/segments. */
  demoWalkthroughHeading?: string;
  demoDescription?: string;
  demoCaptions?: readonly DemoCaption[];
  bgImage?: string;
  media: ReactNode;
};

export const vehrCaseStudy: WorkCard = {
  id: "vehr",
  client: "VEHR Technologies",
  tagline: "Longitudinal Chart Review",
  description:
    "A clinical timeline that brings symptoms, encounters, and measurements into one view, helping clinicians follow a patient’s history and see how changes connect.",
  caseStudyHref: "/case-studies/visual-ehr",
  heroCaseStudyLink: true,
  media: <LinkedCaseStudyMedia bgSrc="/images/vehr/bg.png" shotSrc="/images/vehr/hero.png" />,
};

export const frxCaseStudy: WorkCard = {
  id: "frx",
  client: "Fresenius Medical Care",
  tagline: "In-clinic refill workflow",
  description:
    "Designed an in-chart refill workflow for dialysis clinics. A program manager overseeing four clinics estimated that a large program saves 2–3 hours a week on refill work.",
  caseStudyHref: "/case-studies/frx",
  heroCaseStudyLink: true,
  media: <LinkedCaseStudyMedia bgSrc="/images/frx/bg.png" shotSrc="/images/frx/hero.png" />,
};

function useFadeIn() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setShown(true);
        observer.disconnect();
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, shown };
}

function ProjectHero({ project, flush = false }: { project: WorkCard; flush?: boolean }) {
  const { ref, shown } = useFadeIn();
  const heroMedia =
    project.heroCaseStudyLink && project.caseStudyHref ? (
      <CaseStudyHeroLink
        href={project.caseStudyHref}
        label={`View ${project.client} case study`}
      >
        {project.media}
      </CaseStudyHeroLink>
    ) : (
      project.media
    );

  return (
    <HeroVideoProvider>
      <FloatingPlaybackProvider>
        <div
          ref={ref}
          className={`hero-area group group/hero relative transition-[opacity,translate] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${flush ? "" : "mt-5"} ${shown ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
        >
          {heroMedia}
          {project.demoVideo && !project.heroCaseStudyLink ? (
            <DemoPlayOverlay
              client={project.client}
              video={project.demoVideo}
              title={project.demoTitle}
              subtitle={project.client}
              walkthroughHeading={project.demoWalkthroughHeading}
              description={project.demoDescription}
              bgImage={project.bgImage}
              captions={project.demoCaptions}
              layout="walkthrough"
              demoSwitchId={project.id as "vehr" | "vinyl"}
            />
          ) : null}
          <HeroVideoToggle className={heroToggleClass} />
          <FloatingColumnsToggle className={heroToggleClass} />
        </div>
      </FloatingPlaybackProvider>
    </HeroVideoProvider>
  );
}

export function WorkStudyRow({ project }: { project: WorkCard }) {
  return (
    <article
      id={project.id}
      aria-labelledby={`${project.id}-title`}
      className="grid scroll-mt-28 grid-cols-1 items-start gap-5 lg:scroll-mt-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10"
    >
      <div className="min-w-0">
        <CaseStudyCardHeader
          id={project.id}
          client={project.client}
          tagline={project.tagline}
          taglineClass={workTaglineClass}
          year={project.year}
          href={project.caseStudyHref}
        />
        <p className={`mt-4 ${bodyClass}`}>{project.description}</p>
      </div>
      <ProjectHero project={project} flush />
    </article>
  );
}

export function CaseStudyArticle({
  project,
  wide = false,
}: {
  project: WorkCard;
  /** Full-width row: side-by-side body and CTA on md+, like pre-grid case study cards. */
  wide?: boolean;
}) {
  return (
    <article
      id={project.id}
      aria-labelledby={`${project.id}-title`}
      className={
        wide
          ? "scroll-mt-32 rounded-[16px] border border-black/15 p-5 md:scroll-mt-8 md:p-6"
          : "flex h-full min-w-0 scroll-mt-32 flex-col rounded-[16px] border border-black/15 p-5 md:scroll-mt-8 md:p-6"
      }
    >
      <CaseStudyCardHeader
        id={project.id}
        client={project.client}
        tagline={project.tagline}
        taglineClass={workTaglineClass}
        year={project.year}
      />
      <ProjectHero project={project} />
      <div
        className={
          wide && !project.heroCaseStudyLink
            ? "mt-5 flex w-full flex-col gap-5 md:grid md:grid-cols-2 md:gap-8"
            : wide
              ? "mt-5 flex w-full flex-col gap-5"
              : "mt-5 flex w-full flex-1 flex-col gap-5"
        }
      >
        <p className={bodyClass}>{project.description}</p>
        {project.caseStudyHref && !project.heroCaseStudyLink ? (
          <CaseStudyCardCtas href={project.caseStudyHref} wide={wide} />
        ) : null}
      </div>
    </article>
  );
}

export const dellWorkTitle = "Dell Children’s Health Plan";
export const dellWorkTagline = "Member self-service portal";
export const vinylWorkTitle = "Vinyl Health";
export const vinylWorkTagline = "AI-assisted patient overview";

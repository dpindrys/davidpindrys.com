import Image from "next/image";
import ArrowKeycaps from "./components/ArrowKeycaps";
import { buttonPrimaryClass } from "./components/buttonTokens";
import ColleagueQuotes from "./components/ColleagueQuotes";
import { TalkButton } from "./components/ContactModal";
import LinkedInButton from "./components/LinkedInButton";
import { heroBandClass } from "./lib/heroBand";
import DchpHeroMedia from "./components/DchpHeroMedia";
import HomeChrome from "./components/HomeChrome";
import {
  dellWorkTagline,
  dellWorkTitle,
  vinylWorkTagline,
  frxCaseStudy,
  LinkedCaseStudyMedia,
  vehrCaseStudy,
  WorkStudyRow,
  type WorkCard,
} from "./components/WorkStudyCard";
// import PhotoGroups from "./components/PhotoGroups";
// import { getPhotoGroups } from "./lib/photos";
import {
  bodyClass,
  cardBodyClass,
  cardTitleClass,
  eyebrowClass,
  filledCardClass,
  outlineCardClass,
  sectionGapClass,
  sideLeadClass,
} from "./lib/pageStyles";

const heroLogos = [
  { name: "Ascension", file: "ascension-logo.png", width: 764, height: 201, size: "w-32" },
  { name: "Clinical Ink", file: "clinicalink-logo.png", width: 1565, height: 301, size: "w-36" },
  { name: "Dell Children’s Health Plan", file: "logos/dell-childrens-health-plan-mark.png", width: 360, height: 194, size: "w-28" },
  { name: "U.S. Department of Defense", file: "logos/united-states-department-of-defense-logo-png_seeklogo-509624.png", width: 320, height: 320, size: "w-18" },
  { name: "Fresenius Medical Care", file: "fresenius-logo.png", width: 466, height: 116, size: "w-36" },
  { name: "Optum", file: "logos/optum.png", width: 360, height: 105, size: "w-24" },
] as const;

const offerings = [
  {
    index: "01",
    name: "Find what needs fixing",
    body: "Workflow, usability, and accessibility reviews to uncover where people get stuck. You’ll get clear priorities and practical fixes, informed by research with the people using your product.",
    ideal: "Teams improving an existing product or preparing for launch.",
  },
  {
    index: "02",
    name: "Design what comes next",
    body: "Turn a complex problem into a clear, usable experience, from early research to prototypes and developer handoff, with reusable components to support future growth.",
    ideal: "Teams building something new or rethinking a core workflow.",
  },
  {
    index: "03",
    name: "Bring me onto your team",
    body: "Embedded senior product design for three to six months. I work alongside your product, engineering, and clinical partners to shape decisions and move the work through delivery.",
    ideal: "Teams that need an experienced design partner without a full-time hire.",
  },
] as const;

const processSteps = [
  {
    name: "Understand people and context",
    body: "Learn how clinicians, caregivers, and patients navigate care together. Explore their goals and the constraints they face to understand how design can help.",
  },
  {
    name: "Model the workflow",
    body: "Map tasks, information, and relationships before shaping the interface. Account for handoffs, exceptions, and recovery when things go wrong.",
  },
  {
    name: "Prototype and evaluate",
    body: "Build prototypes and evaluate them with representative users. Observe comprehension, task completion, and confusion, then refine the design.",
  },
  {
    name: "Implement and improve",
    body: "Partner with engineering and clinical teams through implementation. Review accessibility and interaction details, and use feedback from real-world use to guide improvements.",
  },
] as const;

const vinylCaseStudy: WorkCard = {
  id: "vinyl",
  client: "Vinyl Health",
  tagline: vinylWorkTagline,
  caseStudyHref: "/case-studies/vinyl",
  heroCaseStudyLink: true,
  description:
    "An AI-assisted overview that helps clinicians review changes in a patient’s condition and trace generated summaries back to the underlying clinical records.",
  media: <LinkedCaseStudyMedia bgSrc="/images/vinyl/bg.png" shotSrc="/images/vinyl/hero.png" />,
};

const dellCaseStudy: WorkCard = {
  id: "dell",
  client: dellWorkTitle,
  tagline: dellWorkTagline,
  caseStudyHref: "/case-studies/dell-childrens",
  heroCaseStudyLink: true,
  description:
    "Led design of a children’s Medicaid member portal, launching care team, ID card, and prior authorization tools for 40,000+ members in four months.",
  media: <DchpHeroMedia />,
};


export default function Home() {
  return (
    <>
      <main id="main-content" className="min-h-dvh bg-[#F4F2EE]">
        <section data-scroll-section
          aria-labelledby="hero-title"
          className={`${heroBandClass} flex flex-col border-b border-black/10`}
        >
          <div className="mx-auto flex w-full min-w-0 max-w-[1480px] flex-col items-center justify-center px-4 pt-20 text-center md:pt-28">
            <h1
              id="hero-title"
              className="max-w-[20em] font-sans text-[clamp(2.5rem,6vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.04em] text-black"
            >
              I design intuitive experiences
              <br />
              for complex healthcare systems.
            </h1>
            <p className={`mt-6 max-w-[68rem] text-balance md:mt-8 ${bodyClass}`}>
              Through research, systems thinking, and human factors engineering, I design digital
              experiences that simplify workflows, support clinical reasoning, and help healthcare
              professionals work more effectively.
            </p>
            <a href="#work" className={`${buttonPrimaryClass} mt-8 sm:mt-10`}>Selected work</a>
            <div className="mt-5 flex items-center justify-center gap-6">
              <TalkButton variant="text">Let’s connect</TalkButton>
              <LinkedInButton />
            </div>
          </div>
          <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-4">
            <div className="flex flex-1 items-end justify-center pt-6 pb-12 md:pb-16">
              <p className="work-jump hidden items-center gap-2 text-black/70 md:flex [@media(pointer:coarse)]:hidden">
                Scroll with <span className="sr-only">the up and down arrow keys</span>
                <span aria-hidden="true" className="flex gap-1"><ArrowKeycaps /></span>
              </p>
            </div>
            <ul
              aria-label="Organizations"
              role="list"
              className="grid grid-cols-3 items-center gap-x-4 gap-y-3 border-t border-black/10 py-4 md:grid-cols-6"
            >
              {heroLogos.map(({ name, file, width, height, size }) => (
                <li key={name} className="flex min-w-0 items-center justify-center">
                  <Image
                    src={`/images/${file}`}
                    alt={name}
                    width={width}
                    height={height}
                    className={`h-auto max-w-full ${size}`}
                  />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <HomeChrome>
        <div className="w-full max-w-[1200px] px-4 pt-4 pb-8 md:pb-10">
        <section data-scroll-section id="work" aria-labelledby="work-title" className="scroll-mt-28 md:scroll-mt-8">
          <div>
            <h2 id="work-title" className={`${eyebrowClass} mt-1`}>
              Selected work
            </h2>
            <div className="mt-8 flex flex-col gap-14 md:mt-[62px] md:gap-16">
              <WorkStudyRow project={frxCaseStudy} />
              <WorkStudyRow project={vehrCaseStudy} />
              <WorkStudyRow project={dellCaseStudy} />
              <WorkStudyRow project={vinylCaseStudy} />
            </div>
          </div>
        </section>

        <section data-scroll-section
          id="services"
          aria-labelledby="services-title"
          className={`scroll-mt-28 md:scroll-mt-8 ${sectionGapClass}`}
        >
          <div>
            <div>
              <h2 id="services-title" className={eyebrowClass}>
                Services
              </h2>
              <p className={`${sideLeadClass} mt-4 md:mt-5`}>A few ways I can help</p>
              <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                {offerings.map((offer) => (
                  <li key={offer.index} className={`${filledCardClass} flex flex-col`}>
                    <h3 className={cardTitleClass}>
                      {offer.name}
                    </h3>
                    <p className={`${cardBodyClass} mt-3`}>{offer.body}</p>
                    <p className="mt-auto pt-5 font-sans text-[16px] font-medium text-black">Ideal for</p>
                    <p className={`${cardBodyClass} mt-2`}>{offer.ideal}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section data-scroll-section id="quotes" aria-labelledby="quotes-title" className={`scroll-mt-28 md:scroll-mt-8 ${sectionGapClass}`}>
          <div>
            <h2 id="quotes-title" className={eyebrowClass}>
              Testimonials
            </h2>
            <p className={`${sideLeadClass} mt-4 md:mt-5`}>In their words</p>
            <div className="mt-8">
              <ColleagueQuotes />
            </div>
          </div>
        </section>

        <section data-scroll-section
          id="about"
          aria-labelledby="about-title"
          className={`scroll-mt-28 md:scroll-mt-8 ${sectionGapClass}`}
        >
          <div>
            <h2 id="about-title" className={eyebrowClass}>
              About
            </h2>
            <p className={`${sideLeadClass} mt-4 md:mt-5`}>A bit about me</p>
            <div className="mt-8 flex flex-col gap-6 md:gap-8">
              <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3 lg:gap-8">
                <div className="overflow-hidden rounded-[20px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/photos/profile.jpg"
                    alt="David Pindrys"
                    width={512}
                    height={512}
                    className="block h-auto w-full object-cover"
                  />
                </div>
                <div
                  className={`min-w-0 space-y-4 lg:col-span-2 ${bodyClass}`}
                >
                  <p>
                    I&apos;m a healthcare product designer and human factors
                    engineer based in Boston.
                  </p>
                  <p>
                    My interest in healthcare is personal. After a serious car
                    accident, I experienced firsthand the life-changing impact of
                    exceptional medical care. That experience continues to drive
                    my work today. I want to help healthcare professionals
                    deliver the same quality of care I was fortunate enough to
                    receive.
                  </p>
                  <p>
                    I hold a master&apos;s in Human Factors Engineering from Tufts
                    University and a certificate in Human Factors in Medical
                    Devices and Systems. My background in architecture also
                    shapes how I approach design: understanding how people,
                    systems, and their environments interact before designing a
                    solution.
                  </p>
                  <p>
                    I believe design is what makes complex technology useful to
                    people. As technology evolves, particularly with AI, I see an
                    opportunity to spend less time on repetitive tasks and more
                    time understanding problems, challenging assumptions, and
                    making meaningful design decisions.
                  </p>
                  <p>
                    I work with startups and enterprise organizations,
                    collaborating with clinicians, engineers, and product teams
                    to turn complex challenges into intuitive experiences. My
                    work goes beyond aesthetics. It&apos;s about understanding how
                    people think, make decisions, and interact with
                    technology—and designing products that help them do those
                    things better.
                  </p>
                </div>
              </div>
              {/* <PhotoGroups groups={getPhotoGroups()} /> */}
            </div>
          </div>
        </section>

        <section data-scroll-section
          id="process"
          aria-labelledby="process-title"
          className={`scroll-mt-28 pb-20 md:scroll-mt-8 md:pb-28 ${sectionGapClass}`}
        >
          <div>
            <h2 id="process-title" className={sideLeadClass}>
              My design process
            </h2>
            <p className={`mt-4 md:mt-5 ${bodyClass}`}>
              I bring a human factors engineering perspective to healthcare design. I study how people understand
              information, make decisions, and complete tasks within the realities of care, then work with clinical
              and product teams to turn that understanding into accessible, usable experiences that remove barriers to
              delivering and receiving care.
            </p>
            <ol className="mt-8 grid grid-cols-1 gap-4 md:mt-10 md:grid-cols-2 md:gap-6">
              {processSteps.map((step, i) => (
                <li key={step.name} className={`${outlineCardClass} flex items-start gap-5 sm:gap-6`}>
                  <span
                    aria-hidden="true"
                    className="w-[0.56em] shrink-0 text-center font-sans text-[6rem] font-bold leading-[0.74] md:text-[8.5rem] tracking-[-0.04em] text-black"
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className={cardTitleClass}>
                      {step.name}
                    </h3>
                    <p className={`${cardBodyClass} mt-3`}>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        </div>
        </HomeChrome>
      </main>
    </>
  );
}

import { vehrDemoCaptions } from "./vehrDemoCaptions";
import type { DemoCaption } from "../components/DemoDialog";

export type Prototype = {
  id: string;
  client: string;
  focus: string;
  summary: string;
  image: string;
  imageAlt: string;
  /** Optional background for stacked hero (foreground uses `image`). */
  bgImage?: string;
  video: string;
  href: string;
  /** Modal header title (e.g. “Clinical Timeline”). */
  demoTitle?: string;
  /** Modal header subtitle (e.g. client name). */
  demoSubtitle?: string;
  /** Caption list section heading (e.g. “Jordan’s care journey”). */
  demoWalkthroughHeading?: string;
  demoDescription?: string;
  demoCaptions?: readonly DemoCaption[];
};

/**
 * Cache-bust tokens from `stat` mtimes of `public/audio/vinyl#.wav`.
 * Bump the matching entry (or re-stat) whenever a narration file is replaced.
 */
const VINYL_AUDIO_V = {
  1: 1795126161,
  2: 1795126196,
  3: 1795126220,
  4: 1795126246,
  5: 1795126457,
  6: 1795126293,
} as const;

function vinylAudio(n: keyof typeof VINYL_AUDIO_V): string {
  return `/audio/vinyl${n}.wav?v=${VINYL_AUDIO_V[n]}`;
}

/** Timed captions for the Vinyl Health guided demo (narration: public/audio/vinyl1–6.wav). */
export const vinylDemoCaptions: readonly DemoCaption[] = [
  {
    start: 0,
    end: 7,
    text: "The AI summary brings Sarah’s new nausea and changes in sleep and activity into view before the visit.",
    audio: vinylAudio(1),
  },
  {
    start: 7,
    end: 11,
    text: "Paired A1c values show the change at a glance: 7.2% to 6.8%.",
    audio: vinylAudio(2),
  },
  {
    start: 11,
    end: 17,
    text: "The clinician can compare what Sarah reported with device readings and lab results from the same period.",
    audio: vinylAudio(3),
  },
  {
    start: 17,
    end: 24,
    text: "The linked visit note explains why Sarah stopped gabapentin: drowsiness was affecting her work.",
    audio: vinylAudio(4),
  },
  {
    start: 24,
    end: 28,
    text: "Closing the note returns the clinician to the summary they were checking.",
    audio: vinylAudio(5),
  },
  {
    start: 28,
    text: "Sarah’s preferences sit beside the clinical summary, so the clinician can consider both when discussing next steps.",
    audio: vinylAudio(6),
  },
];

export const prototypes: readonly Prototype[] = [
  {
    id: "vehr",
    client: "VEHR Technologies",
    focus: "Clinical timeline",
    summary:
      "A clinical timeline that brings symptoms, encounters, and measurements into one view, helping clinicians follow a patient’s history and see how changes connect.",
    image: "/images/vehr/hero.png",
    imageAlt:
      "VEHR clinical timeline for Jordan Reyes, with conditions, demographics, and a measurement heatmap.",
    bgImage: "/images/vehr/bg.png",
    video: "/videos/vehr-zoom-subtly.mp4",
    href: "https://visual-ehr.vercel.app",
    demoTitle: "Clinical Timeline",
    demoSubtitle: "VEHR Technologies",
    demoWalkthroughHeading: "Jordan’s care journey",
    demoDescription:
      "Jordan is a patient with type 2 diabetes and hypertension. After urgent care and an ER visit, his follow-up records show improving symptoms, blood pressure, and blood sugar.",
    demoCaptions: vehrDemoCaptions,
  },
  {
    id: "vinyl",
    client: "Vinyl Health",
    focus: "AI-assisted patient overview",
    summary:
      "An AI-assisted overview that helps clinicians review changes in a patient’s condition and trace generated summaries back to the underlying clinical records.",
    image: "/images/vinyl/hero.png",
    imageAlt:
      "Vinyl Health overview for Sarah Chen, with prioritized insights linked to source records and a clinical timeline.",
    bgImage: "/images/vinyl/bg.png",
    video: "/videos/vinyl.mp4",
    href: "https://vinylhealth.vercel.app/",
    demoTitle: "AI-assisted patient overview",
    demoSubtitle: "Vinyl Health",
    demoWalkthroughHeading: "Sarah’s care journey",
    demoDescription:
      "Sarah Chen is a patient and high school teacher managing diabetes, back pain, and anxiety. Her blood sugar is improving, but new nausea, reduced sleep, and rising work stress are affecting her daily life.",
    demoCaptions: vinylDemoCaptions,
  },
];
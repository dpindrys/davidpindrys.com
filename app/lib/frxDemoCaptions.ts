import type { DemoCaption } from "./demoNarration";

/** Cache-bust tokens from `stat` mtimes of `public/audio/frx#.wav`. */
const FRX_AUDIO_V = {
  1: 1795126910,
  2: 1795126931,
  3: 1795126950,
  4: 1795126969,
  5: 1795126986,
  6: 1795127012,
} as const;

function frxAudio(n: keyof typeof FRX_AUDIO_V): string {
  return `/audio/frx${n}.wav?v=${FRX_AUDIO_V[n]}`;
}

/**
 * Timed captions for the Fresenius guided demo (narration: public/audio/frx1–6.wav).
 * Cue 0 is a silent rest lead (start === end === 0): shown on open / at rest /
 * before narration via preferRestLead. Timed lookup skips it so cue 1 still owns
 * t ∈ [0, 5) once playback starts. Cues 1–6 keep video + frx1–6 narration sync.
 */
export const frxDemoCaptions: readonly DemoCaption[] = [
  {
    start: 0,
    end: 0,
    text: "Jane has four prescriptions. The nurse can see which refill is overdue and which medication is on hold.",
  },
  {
    start: 0,
    end: 5,
    text: "Status labels show the nurse which refill is more than 30 days overdue.",
    audio: frxAudio(1),
  },
  {
    start: 5,
    end: 9.35,
    text: "The nurse can check Jane’s address and coverage alongside her medications.",
    audio: frxAudio(2),
  },
  {
    start: 9.35,
    end: 14,
    text: "Each medication has its own Refill button, so the request starts with the right prescription.",
    audio: frxAudio(3),
  },
  {
    start: 14,
    end: 19,
    text: "The refill form opens in Jane’s chart, with her contact details still in view.",
    audio: frxAudio(4),
  },
  {
    start: 19,
    end: 23,
    text: "Before submitting, the nurse can confirm where the refill will ship and what Jane will pay.",
    audio: frxAudio(5),
  },
  {
    start: 23,
    text: "After submission, the nurse can check shipment status in the same chart when Jane calls.",
    audio: frxAudio(6),
  },
];

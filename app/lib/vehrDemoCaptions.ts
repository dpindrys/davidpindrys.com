import type { DemoCaption } from "../components/DemoDialog";

/** Cache-bust tokens from `stat` mtimes of `public/audio/vehr#.wav`. */
const VEHR_AUDIO_V = {
  1: 1795113036,
  2: 1795112368,
  3: 1795112401,
  4: 1795112427,
  5: 1795112449,
  6: 1795112467,
} as const;

function vehrAudio(n: keyof typeof VEHR_AUDIO_V): string {
  return `/audio/vehr${n}.wav?v=${VEHR_AUDIO_V[n]}`;
}

/** Timed captions for the VEHR guided demo (narration: public/audio/vehr1–6.wav). */
export const vehrDemoCaptions: readonly DemoCaption[] = [
  {
    start: 0,
    end: 5,
    text: "One timeline shows how Jordan’s diabetes and hypertension have changed across visits.",
    audio: vehrAudio(1),
  },
  {
    start: 5,
    end: 10,
    text: "Visit markers show when Jordan sought urgent care relative to the symptoms he reported.",
    audio: vehrAudio(2),
  },
  {
    start: 10,
    end: 14,
    text: "Hovering over a point reveals what Jordan reported on that date.",
    audio: vehrAudio(3),
  },
  {
    start: 14,
    end: 18,
    text: "A shared date axis lets clinicians compare medication changes with vitals and labs.",
    audio: vehrAudio(4),
  },
  {
    start: 18,
    end: 25,
    text: "Across follow-ups, clinicians can trace Jordan’s A1c from 10.8% to 6.7% alongside his blood pressure.",
    audio: vehrAudio(5),
  },
  {
    start: 25,
    text: "The timeline gives the next visit context: which trends have improved, and which still need a closer look?",
    audio: vehrAudio(6),
  },
];
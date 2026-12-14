import { versionedSrc } from "../lib/versionedSrc";
import FloatingColumns from "./FloatingColumns";

const screen = (src: string, width: number, height: number) => ({
  src: versionedSrc(src),
  width,
  height,
});

type DchpHeroMediaProps = {
  /** Rounded border card chrome. Default true for homepage. */
  framed?: boolean;
  /**
   * `overlay` — web home with phone in front (homepage card).
   * `float` — phone beside drifting portal screens (case study hero / prior card).
   */
  layout?: "overlay" | "float";
};

/** Dell Children’s portal hero media. Render float layout inside FloatingPlaybackProvider. */
export default function DchpHeroMedia({
  framed = true,
  layout = "overlay",
}: DchpHeroMediaProps) {
  const shellClass = `relative w-full overflow-hidden ${
    layout === "float"
      ? "aspect-[2628/1734]"
      : "aspect-[16/10]"
  } ${
    framed
      ? "select-none rounded-[12px] border border-black/15 transition-colors duration-300 ease-out group-hover:border-black/30 group-focus-within:border-black/30 motion-reduce:transition-none"
      : ""
  }`;

  if (layout === "float") {
    // Background is owned by the case study hero band so it can go full-bleed.
    return (
      <div className={shellClass}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          data-case-study-hero-chart=""
          width={383}
          height={834}
          src="/images/dellchildrens/home-mobile2.png"
          alt="Dell Children’s Health Plan member portal on a phone, showing the home screen quick links, alongside care team, provider results, claims, and ID card request screens."
          draggable={false}
          className="absolute left-[10%] top-1/2 h-[90%] w-auto -translate-y-1/2"
        />
        <FloatingColumns
          className="absolute inset-y-0 left-[55%] right-[5%] grid grid-cols-2 gap-[5%]"
          columns={[
            {
              duration: 150,
              images: [
                screen("/images/dellchildrens/carestart.png", 367, 570),
                screen("/images/dellchildrens/home-long.png", 367, 1156),
                screen("/images/dellchildrens/all-claims.png", 343, 853),
              ],
            },
            {
              duration: 170,
              delay: 43,
              images: [
                screen("/images/dellchildrens/careteam2x.png", 367, 898),
                screen("/images/dellchildrens/request-cards.png", 343, 801),
                screen("/images/dellchildrens/claim.png", 375, 721),
              ],
            },
          ]}
        />
      </div>
    );
  }

  return (
    <div className={shellClass}>
      {framed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/images/dellchildrens/hero-bg.png"
          alt=""
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full origin-center object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105 motion-safe:group-focus-within:scale-105 motion-reduce:transition-none"
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[5%] top-1/2 w-[72%] -translate-y-1/2">
          <div className="origin-center overflow-hidden rounded-[12px] bg-white shadow-[0_24px_60px_-20px_rgba(15,40,80,0.35)] transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-[1.025] motion-safe:group-focus-within:-translate-y-1 motion-safe:group-focus-within:scale-[1.025] motion-reduce:transition-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/dellchildrens/home-desktop-89.png"
              alt=""
              draggable={false}
              className="block h-auto w-full"
            />
          </div>
        </div>
        <div className="absolute right-[8%] top-1/2 z-10 h-[84%] -translate-y-1/2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            data-case-study-shot=""
            width={383}
            height={834}
            src="/images/dellchildrens/home-mobile2.png"
            alt="Dell Children’s Health Plan member home on the web, with the phone screen in front showing quick links and covered members."
            draggable={false}
            className="block h-full w-auto origin-center drop-shadow-[0_18px_36px_rgba(15,40,80,0.38)] transition-transform duration-500 ease-out motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:scale-[1.04] motion-safe:group-focus-within:-translate-y-1.5 motion-safe:group-focus-within:scale-[1.04] motion-reduce:transition-none"
          />
        </div>
      </div>
    </div>
  );
}

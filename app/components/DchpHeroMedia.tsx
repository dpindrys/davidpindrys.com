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
  const shellClass = `group/dchp relative w-full overflow-hidden ${
    layout === "float"
      ? "aspect-[2628/1734]"
      : "aspect-[16/10]"
  } ${framed ? "select-none rounded-[12px] border border-black/15" : ""}`;

  if (layout === "float") {
    // Background is owned by the case study hero band so it can go full-bleed.
    return (
      <div className={shellClass}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dellchildrens/home-mobile2.png"
          alt="Dell Children’s Health Plan member portal on a phone, showing the home screen quick links, alongside care team, provider results, claims, and ID card request screens."
          draggable={false}
          className="absolute left-[10%] top-0 h-auto w-[30%] origin-[50%_84%] transition-transform duration-500 ease-out motion-safe:group-hover/dchp:scale-[1.03] motion-reduce:transition-none"
        />
        <FloatingColumns
          className="absolute inset-y-0 left-[55%] right-[5%] grid grid-cols-2 gap-[5%]"
          columns={[
            {
              duration: 210,
              images: [
                screen("/images/dellchildrens/carestart.png", 367, 570),
                screen("/images/dellchildrens/home-long.png", 367, 1156),
                screen("/images/dellchildrens/all-claims.png", 343, 853),
              ],
            },
            {
              duration: 240,
              delay: 60,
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
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      <div className="pointer-events-none absolute inset-0 origin-center transition-transform duration-500 ease-out motion-safe:group-hover/dchp:scale-[1.02] motion-reduce:transition-none">
        <div className="absolute left-[5%] top-1/2 w-[74%] -translate-y-1/2 overflow-hidden rounded-[12px] bg-white shadow-[0_24px_60px_-20px_rgba(15,40,80,0.35)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/dellchildrens/home-desktop-89.png"
            alt=""
            draggable={false}
            className="block h-auto w-full"
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/dellchildrens/home-mobile2.png"
          alt="Dell Children’s Health Plan member home on the web, with the phone screen in front showing quick links and covered members."
          draggable={false}
          className="absolute right-[4%] top-1/2 z-10 h-[88%] w-auto -translate-y-1/2 drop-shadow-[0_18px_36px_rgba(15,40,80,0.38)]"
        />
      </div>
    </div>
  );
}

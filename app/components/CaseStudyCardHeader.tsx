import Link from "next/link";

import { companyNameClass } from "../lib/pageStyles";

export default function CaseStudyCardHeader({
  id,
  client,
  tagline,
  taglineClass,
  year,
  href,
}: {
  id: string;
  client: string;
  tagline: string;
  taglineClass: string;
  year?: string;
  href?: string;
}) {
  const title = href ? (
    <Link href={href} className="outline-none hover:underline focus-visible:underline">
      {tagline}
    </Link>
  ) : (
    tagline
  );

  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <h3 id={`${id}-title`} className={companyNameClass}>
          {title}
        </h3>
        <p className={taglineClass}>{client}</p>
      </div>
      {year ? (
        <p className="shrink-0 font-sans text-[15px] leading-[1.25] text-black/80 md:text-[16px]">{year}</p>
      ) : null}
    </div>
  );
}

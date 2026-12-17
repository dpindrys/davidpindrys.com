import { buttonOutlineClass } from "./buttonTokens";

export default function SidebarPrototypeLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${buttonOutlineClass} w-full justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F2EE]`}
      aria-label="Interactive prototype (opens in new tab)"
    >
      <span>Interactive prototype</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="shrink-0"
        aria-hidden
      >
        <path d="M7 17L17 7M17 7H10M17 7V15" />
      </svg>
    </a>
  );
}

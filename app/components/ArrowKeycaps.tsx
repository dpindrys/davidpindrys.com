export default function ArrowKeycaps({ directions = ["up", "down"] }: { directions?: readonly ("up" | "down")[] }) {
  return (
    <>
      {directions.map(direction => (
        <svg key={direction} width="28" height="30" viewBox="0 0 28 30" fill="none" focusable="false">
          <rect x="0.5" y="2.5" width="27" height="27" rx="5" fill="currentColor" fillOpacity=".14" stroke="currentColor" />
          <g>
            <rect x="0.5" y="0.5" width="27" height="26" rx="5" fill="#F4F2EE" fillOpacity=".94" stroke="currentColor" />
            <path d="M14 19V8m-5 5 5-5 5 5" transform={direction === "down" ? "rotate(180 14 13.5)" : undefined}
              stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      ))}
    </>
  );
}

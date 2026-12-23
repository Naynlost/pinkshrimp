const PATHS = {
  right: "M4 10h11M10 5l5 5-5 5",
  down: "M10 4v11M5 10l5 5 5-5",
};

/** direction: "right" | "down" */
export default function Arrow({ direction = "right", className = "" }) {
  return (
    <svg className={className} viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
      <path d={PATHS[direction]} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

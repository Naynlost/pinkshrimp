import "./Chip.css";

/** tone: "pink" | "blue" | "ghost" */
export default function Chip({ tone = "pink", children }) {
  return <span className={`chip chip--${tone}`}>{children}</span>;
}

import AppLink from "./AppLink";
import Arrow from "./Arrow";
import "./TextLink.css";

/** arrow: "right" | "down" | null (без стрелки) */
export default function TextLink({ href, onDark = false, arrow = "right", children }) {
  return (
    <AppLink href={href} className={`text-link${onDark ? " text-link--on-dark" : ""}`}>
      {children}
      {arrow && <Arrow direction={arrow} />}
    </AppLink>
  );
}

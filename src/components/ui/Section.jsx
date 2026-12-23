/** Полноширинный блок страницы. tone: "lilac" | "pink" | "plum" */
export default function Section({ id, tone = "lilac",borderTop = false, borderBottom = false, className = "", children }) {
  const classes = [
    "section",
    `section--${tone}`,
    borderTop && "section--border-top",
    borderBottom && "section--border-bottom",
    className,
  ].filter(Boolean).join(" ");

  return (
    <section id={id} className={classes}>
      <div className="container">{children}</div>
    </section>
  );
}

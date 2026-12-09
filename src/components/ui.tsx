// Small pieces used across the page.

/** The diagonal arrow used on links and buttons. */
export function Arrow() {
  return (
    <svg className="ar" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 9 9 3M4.2 3H9v4.8" />
    </svg>
  );
}

/** The downward arrow on "Enter RASA World". */
export function ArrowDown() {
  return (
    <svg className="ar" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M6 2v8M2.5 6.5 6 10l3.5-3.5" />
    </svg>
  );
}

/** "Atelier by RASA": Atelier big in the gradient, BY small, the RASA mark (the mark is drawn by CSS, .logo). */
export function Lockup() {
  return (
    <span className="lockup" role="img" aria-label="Atelier by RASA">
      <span className="lk-a">Atelier</span>
      <span className="lk-by">by</span>
      <span className="logo lk-logo" />
    </span>
  );
}

/** The accent (gradient) words inside a headline. */
export function Acc({ children }: { children: React.ReactNode }) {
  return <span className="acc">{children}</span>;
}

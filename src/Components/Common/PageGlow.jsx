export default function PageGlow({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] max-h-full bg-[radial-gradient(ellipse_at_top_left,rgba(99,102,241,0.18),transparent_55%),radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.12),transparent_50%)] ${className}`}
    />
  );
}

import { useEffect, useId, useRef } from "react";
import { StarOutlined } from "@ant-design/icons";
import Button from "./Button";
import "./CelebrationModal.css";

const particleKinds = ["balloon", "confetti", "popper", "confetti"];
const particleColors = ["#818cf8", "#38bdf8", "#a78bfa"];
const particles = Array.from({ length: 18 }, (_, index) => ({
  kind: particleKinds[index % particleKinds.length],
  color: particleColors[index % particleColors.length],
  left: `${6 + ((index * 31) % 89)}%`,
  delay: `${(index % 7) * 0.22}s`,
  duration: `${(3.5 + (index % 5) * 0.35).toFixed(2)}s`,
  drift: index % 2 === 0 ? "44px" : "-44px",
}));

export default function CelebrationModal({
  firstName,
  birthday = false,
  anniversaryYears = 0,
  onDismiss,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();
  const hasAnniversary = anniversaryYears > 0;
  const hasCelebration = birthday || hasAnniversary;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (hasCelebration && dialog && !dialog.open) {
      dialog.showModal();
    }
  }, [hasCelebration]);

  if (!hasCelebration) return null;

  const title = birthday
    ? `Happy birthday${firstName ? `, ${firstName}` : ""}!`
    : "Happy StarNidus anniversary!";

  const yearsLabel = anniversaryYears === 1 ? "year" : "years";

  const message = hasAnniversary
    ? birthday
      ? `You're also celebrating ${anniversaryYears} ${yearsLabel} on StarNidus. Thank you for being part of our community.`
      : `You've been part of StarNidus for ${anniversaryYears} ${yearsLabel}. Thank you for being here.`
    : "Wishing you a wonderful day from the StarNidus team.";

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={onDismiss}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden border-0 bg-transparent p-0 text-white backdrop:bg-black/65 backdrop:backdrop-blur-sm"
    >
      <div className="relative isolate grid h-full place-items-center p-4">
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          {particles.map((particle) => (
            <span
              key={particle.left}
              className={`celebration-particle celebration-particle--${particle.kind}`}
              style={{
                "--particle-color": particle.color,
                "--particle-left": particle.left,
                "--particle-delay": particle.delay,
                "--particle-duration": particle.duration,
                "--particle-drift": particle.drift,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-3xl border border-white/10 bg-gray-950 shadow-2xl shadow-black/60">
          <div className="bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.22),transparent_65%)] px-6 py-8 text-center sm:px-9 sm:py-10">
            <div
              aria-hidden="true"
              className="mx-auto grid size-12 place-items-center rounded-2xl border border-indigo-400/25 bg-indigo-400/10 text-xl text-indigo-300"
            >
              <StarOutlined />
            </div>

            <h2 id={titleId} className="mt-5 text-2xl font-semibold tracking-tight sm:text-3xl">
              {title}
            </h2>
            <p id={descriptionId} className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-gray-400">
              {message}
            </p>

            <Button className="mt-7 px-6" onClick={() => dialogRef.current.close()}>
              Continue
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

"use client";

import { useEffect, useState } from "react";

/**
 * Terminal-style typewriter that cycles phrases:
 * types → holds → deletes → next.
 */
export default function TypingText({
  phrases,
  typeSpeed = 55,
  deleteSpeed = 28,
  holdTime = 1600,
  className = "",
}: {
  phrases: string[];
  typeSpeed?: number;
  deleteSpeed?: number;
  holdTime?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[index % phrases.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), holdTime);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % phrases.length);
    } else {
      timeout = setTimeout(
        () => {
          setText((prev) =>
            deleting
              ? current.slice(0, prev.length - 1)
              : current.slice(0, prev.length + 1)
          );
        },
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, phrases, typeSpeed, deleteSpeed, holdTime]);

  return (
    <span className={className}>
      <span className="text-holo">{text}</span>
      <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse-glow bg-cyan-glow align-middle" />
    </span>
  );
}

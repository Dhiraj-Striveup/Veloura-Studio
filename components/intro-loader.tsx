"use client";

import { useEffect, useState } from "react";

export function IntroLoader() {
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches) {
      setIsDone(true);
      return;
    }

    const timer = window.setTimeout(() => setIsDone(true), 2300);
    return () => window.clearTimeout(timer);
  }, []);

  if (isDone) return null;

  return (
    <div className="intro-loader" aria-hidden="true">
      <div className="intro-mark">V</div>
      <div className="intro-copy">
        <span>Veloura</span>
        <span>Studio</span>
      </div>
      <p>Luxury Salon & Beauty Lounge</p>
    </div>
  );
}

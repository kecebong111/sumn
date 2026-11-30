"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function AnimatedLandscape() {
  const [motionEnabled, setMotionEnabled] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const updatePreference = () => setMotionEnabled(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <Image src="/sumn-landscape.svg" alt="" fill priority sizes="100vw" className="absolute inset-0 object-cover object-[center_62%] sm:object-center" />
      {motionEnabled ? <svg className="landscape-motion absolute inset-0 h-full w-full" viewBox="0 0 1800 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g className="landscape-clouds" fill="#fff9e9" fillOpacity=".52">
          <path d="M170 210c0-30 24-54 54-54 20 0 37 11 47 28 8-7 18-11 30-11 25 0 45 20 45 45 0 2 0 5-1 7H171c-1-5-1-10-1-15Z" />
          <path d="M1050 150c0-23 19-42 42-42 16 0 29 9 36 22 6-6 15-9 23-9 20 0 36 16 36 36v7h-136c-1-4-1-9-1-14Z" />
        </g>
        <circle className="landscape-sun" cx="1502" cy="310" r="124" fill="#f0b057" fillOpacity=".2" />
        <path className="landscape-water" d="M190 889c106-13 190-3 274 29m56 15c94 10 171 1 263-29m123-21c96-17 175-6 250 22m74 17c105 12 208 0 298-29" fill="none" stroke="#fff3cf" strokeWidth="8" strokeLinecap="round" strokeOpacity=".72" />
      </svg> : null}
    </div>
  );
}

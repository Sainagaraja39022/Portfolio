"use client";

import { useState } from "react";
import { useReducedMotionPreference } from "./use-reduced-motion";

export function SkillMarquee({ skills }: { skills: string[] }) {
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotionPreference();

  if (skills.length === 0) return null;

  return (
    <div className="skill-marquee">
      <p className="visually-hidden">Technologies: {skills.join(", ")}.</p>
      <div aria-hidden="true">
        {[skills.filter((_, index) => index % 2 === 0), skills.filter((_, index) => index % 2 === 1)].filter((row) => row.length > 0).map((row, rowIndex) => (
          <div className="skill-ribbon-mask" key={rowIndex}>
            <div className={`skill-ribbon-track${paused ? " is-paused" : ""}`}>
              {[0, 1].map((copy) => (
                <div className="skill-ribbon" key={copy}>
                  {row.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <button
        aria-pressed={paused}
        className="skill-marquee-toggle"
        disabled={reduced}
        onClick={() => setPaused((current) => !current)}
        type="button"
      >
        {reduced ? "Animation off" : paused ? "Play animation" : "Pause animation"}
      </button>
    </div>
  );
}

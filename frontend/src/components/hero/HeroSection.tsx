"use client";

import {
  motion,
  MotionConfig,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import type { MouseEvent } from "react";
import { useReducedMotionPreference } from "../use-reduced-motion";
import { AnimatedGreeting } from "./AnimatedGreeting";
import { HeroPortrait } from "./HeroPortrait";
import { Navbar } from "./Navbar";
import { ProfessionalStats } from "./ProfessionalStats";
import "./hero.css";

export function HeroSection({ experience }: { experience: string }) {
  const reduceMotion = useReducedMotionPreference();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const portraitX = useSpring(useTransform(pointerX, [-1, 1], [-7, 7]), {
    stiffness: 40,
    damping: 22,
  });
  const portraitY = useSpring(useTransform(pointerY, [-1, 1], [-5, 5]), {
    stiffness: 40,
    damping: 22,
  });
  const lightX = useTransform(pointerX, [-1, 1], ["38%", "62%"]);
  const lightY = useTransform(pointerY, [-1, 1], ["8%", "28%"]);

  function moveLight(event: MouseEvent<HTMLElement>) {
    if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  }

  function resetLight() {
    pointerX.set(0);
    pointerY.set(0);
  }

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <section
        aria-labelledby="cinematic-title"
        className="cinematic-hero relative isolate"
        onMouseLeave={resetLight}
        onMouseMove={moveLight}
      >
        <motion.div
          aria-hidden="true"
          className="cinematic-ambient"
          style={{ backgroundPositionX: lightX, backgroundPositionY: lightY }}
        />
        <div aria-hidden="true" className="cinematic-grain" />
        <div className="cinematic-scene">
          <AnimatedGreeting />
          <h1 className="cinematic-name" id="cinematic-title">
            Sai Naga Raja
          </h1>
          <motion.div
            className="cinematic-portrait-layer"
            style={{ x: reduceMotion ? 0 : portraitX, y: reduceMotion ? 0 : portraitY }}
          >
            <HeroPortrait />
          </motion.div>
        </div>
        <div aria-hidden="true" className="cinematic-vignette" />
        <div className="cinematic-intro">
          <h2>I build reliable software and solve complex problems.</h2>
          <p>
            I&apos;m Sai Naga Raja, a software developer with {experience} of
            professional experience in C++ software engineering. I bring a
            strong foundation in OOP, debugging, testing and code quality, and
            I&apos;m extending that experience into Java backend development.
          </p>
          <a className="cinematic-work-link" href="#work">
            Explore my work <ArrowDownRight aria-hidden="true" size={16} />
          </a>
        </div>
        <div className="cinematic-stats-wrap">
          <ProfessionalStats experience={experience} />
        </div>
      </section>
    </MotionConfig>
  );
}

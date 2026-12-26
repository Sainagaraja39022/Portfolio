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

export function HeroSection() {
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
          <h2>I build software that makes a difference.</h2>
          <p>
            I&apos;m Sai Naga Raja, a Software Developer passionate about solving
            complex problems, building reliable applications, and creating
            meaningful digital experiences.
          </p>
          <p>
            With professional experience in C++ software development, I&apos;m
            expanding into Java backend engineering and scalable applications.
          </p>
          <a className="cinematic-work-link" href="#work">
            Explore my work <ArrowDownRight aria-hidden="true" size={16} />
          </a>
        </div>
        <div className="cinematic-stats-wrap">
          <ProfessionalStats />
        </div>
      </section>
    </MotionConfig>
  );
}

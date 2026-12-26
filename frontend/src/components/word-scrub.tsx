"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { useReducedMotionPreference } from "./use-reduced-motion";

function ScrubWord({
  word,
  index,
  count,
  progress,
  reduced,
}: {
  word: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reduced: boolean;
}) {
  const start = index / count;
  const step = 1 / count;
  const highlight = useTransform(
    progress,
    [start, start + step * 0.15, start + step * 0.7, start + step],
    [0, 1, 1, 0],
  );
  const white = useTransform(progress, [start + step * 0.7, start + step], [0, 1]);

  return (
    <>
      <span className="scrub-word">
        {word}
        <motion.span aria-hidden="true" className="scrub-word-highlight" style={{ opacity: reduced ? 0 : highlight }}>
          {word}
        </motion.span>
        <motion.span aria-hidden="true" className="scrub-word-light" style={{ opacity: reduced ? 1 : white }}>
          {word}
        </motion.span>
      </span>{" "}
    </>
  );
}

export function WordScrub({ paragraphs }: { paragraphs: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPreference();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 35%"],
  });
  const paragraphsOfWords = paragraphs.map((paragraph) => paragraph.trim().split(/\s+/));
  const count = paragraphsOfWords.reduce((total, words) => total + words.length, 0);

  return (
    <div className="about-copy" ref={ref}>
      {paragraphsOfWords.map((words, paragraphIndex) => (
        <p className={`word-scrub${paragraphIndex === 0 ? " body-copy" : ""}`} key={paragraphs[paragraphIndex]}>
          {words.map((word, index) => (
            <ScrubWord
              key={`${index}-${word}`}
              word={word}
              index={paragraphsOfWords.slice(0, paragraphIndex).reduce((total, previous) => total + previous.length, index)}
              count={count}
              progress={scrollYProgress}
              reduced={reduced}
            />
          ))}
        </p>
      ))}
    </div>
  );
}

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useReducedMotionPreference } from "../use-reduced-motion";

const greetings = [
  { text: "Hello", lang: "en" },
  { text: "नमस्ते", lang: "hi" },
  { text: "నమస్కారం", lang: "te" },
  { text: "ನಮಸ್ಕಾರ", lang: "kn" },
  { text: "வணக்கம்", lang: "ta" },
] as const;

export function AnimatedGreeting() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotionPreference();
  const greeting = greetings[index] ?? greetings[0];

  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % greetings.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  return (
    <p className="cinematic-greeting">
      <span className="greeting-animated" aria-hidden="true">
        <AnimatePresence initial={false} mode="wait">
          <motion.span
            animate={{ opacity: 1 }}
            className="greeting-word"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
            key={greeting.lang + greeting.text}
            lang={greeting.lang}
            transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
          >
            {greeting.text},
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="sr-only" lang={greeting.lang}>{greeting.text},</span>
      <span>&nbsp;I am</span>
    </p>
  );
}

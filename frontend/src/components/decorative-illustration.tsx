"use client";

import { motion } from "framer-motion";
import { useReducedMotionPreference } from "./use-reduced-motion";

const strokes = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 },
};

export function DecorativeIllustration({
  variant,
  className,
}: {
  variant: "code" | "orbit" | "circuit" | "arrow" | "terminal";
  className: string;
}) {
  const reduced = useReducedMotionPreference();

  return (
    <motion.svg
      aria-hidden="true"
      className={`decorative-illustration ${className}`}
      fill="none"
      initial={reduced ? false : "hidden"}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      transition={{ duration: 1.2, ease: "easeOut" }}
      variants={strokes}
      viewBox={variant === "code" ? "0 0 200 160" : "0 0 160 120"}
      viewport={{ once: true, amount: 0.3 }}
      whileInView="visible"
    >
      {variant === "code" && (
        <>
          <motion.g fill="#f3e7d8" fontFamily="monospace" fontSize="16" fontStyle="italic" stroke="none" variants={strokes}>
            <text x="6" y="24"><tspan fill="#e2aa68">while</tspan> (alive) {"{"}</text>
            <text x="23" y="47"><tspan fill="#e2aa68">learn</tspan>();</text>
            <text x="23" y="70"><tspan fill="#e2aa68">build</tspan>();</text>
            <text x="23" y="93"><tspan fill="#e2aa68">debug</tspan>();</text>
            <text x="23" y="116"><tspan fill="#e2aa68">repeat</tspan>();</text>
            <text x="6" y="139">{"}"}</text>
          </motion.g>
          <motion.path variants={strokes} d="M32 145c29 5 72 5 104 0m18-27v10m-5-5h10" />
        </>
      )}
      {variant === "orbit" && (
        <>
          <motion.path variants={strokes} d="M24 64c2-20 27-35 57-33s52 18 51 35-26 30-55 28S22 82 24 64Zm13-5c8-26 25-43 44-39s30 28 24 53-25 43-44 39S29 84 37 59Z" />
          <motion.path variants={strokes} d="m60 53 24 13 21-22M60 53l4 24 20-11 13 20M84 66l21-22" />
          <motion.circle variants={strokes} cx="60" cy="53" r="4" />
          <motion.circle variants={strokes} cx="84" cy="66" r="4" />
          <motion.circle variants={strokes} cx="105" cy="44" r="4" />
          <motion.circle variants={strokes} cx="64" cy="77" r="4" />
          <motion.circle variants={strokes} cx="97" cy="86" r="4" />
          <motion.path variants={strokes} d="M135 21v12m-6-6h12M21 88v9m-4.5-4.5h9" />
        </>
      )}
      {variant === "circuit" && (
        <>
          <motion.path variants={strokes} d="M13 78h28l15-19h24l14-20h43M16 93h40l15-18h25l14-17h27M32 29h25l13 17h17" />
          <motion.circle variants={strokes} cx="13" cy="78" r="4" />
          <motion.circle variants={strokes} cx="16" cy="93" r="4" />
          <motion.circle variants={strokes} cx="32" cy="29" r="4" />
          <motion.circle variants={strokes} cx="141" cy="39" r="4" />
          <motion.circle variants={strokes} cx="141" cy="58" r="4" />
          <motion.path variants={strokes} d="M119 13v12m-6-6h12" />
        </>
      )}
      {variant === "arrow" && (
        <motion.path variants={strokes} d="M16 25c15 2 22 17 42 17 22 0 30-16 51-12 17 3 24 17 22 40m-11-8 11 10 9-13M26 66v10m-5-5h10" />
      )}
      {variant === "terminal" && (
        <>
          <motion.path variants={strokes} d="m15 46 12 10-12 10m22 0h24M75 56h18l12-16h28m-28 16 12 16h16M137 28v10m-5-5h10" />
          <motion.circle variants={strokes} cx="137" cy="40" r="4" />
          <motion.circle variants={strokes} cx="137" cy="72" r="4" />
        </>
      )}
    </motion.svg>
  );
}

export function ContactBadge() {
  return (
    <a className="contact-badge" href="#contact-form">
      <span className="visually-hidden">Go to the contact form</span>
      <svg aria-hidden="true" fill="none" viewBox="0 0 120 120">
        <defs>
          <path d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0" id="contact-badge-circle" />
        </defs>
        <circle cx="60" cy="60" r="56" stroke="currentColor" strokeWidth="1" />
        <text fill="currentColor" fontSize="8.2" fontWeight="600" letterSpacing="2">
          <textPath href="#contact-badge-circle">LET&apos;S BUILD SOMETHING · LET&apos;S BUILD SOMETHING · </textPath>
        </text>
        <path d="M43 60h34m-12-12 12 12-12 12" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
      </svg>
    </a>
  );
}

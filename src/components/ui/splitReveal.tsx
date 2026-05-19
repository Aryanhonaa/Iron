"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface AdvancedSplitRevealProps {
  text: string;
  delay?: number;
  staggerChildren?: number;
  className?: string;
}

export function AdvancedSplitReveal({
  text,
  delay = 0,
  staggerChildren = 0.03,
  className = "",
}: AdvancedSplitRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  // Split into characters for granular animation
  const characters = text.split("");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerChildren,
        delayChildren: delay,
      },
    },
  };

  const childVariants = {
    hidden: {
      y: 40,
      opacity: 0,
      rotateX: -90,
      filter: "blur(8px)",
    },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1] as const, // Type assertion for cubic bezier
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      className={`inline-flex flex-wrap ${className}`}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
    >
      {characters.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className="inline-block"
          variants={childVariants}
          style={{
            transformStyle: "preserve-3d",
            whiteSpace: char === " " ? "pre" : "normal",
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.div>
  );
}
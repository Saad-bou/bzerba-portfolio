"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right";
}) {
  const directionMap = {
    up: { y: 28, x: 0 },
    left: { y: 0, x: -40 },
    right: { y: 0, x: 40 },
  };
  const offset = directionMap[direction];

  return (
    <motion.div
      initial={{ opacity: 0, y: offset.y, x: offset.x, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.7,
        delay,
        ease: [0.22, 1, 0.36, 1],
        filter: { duration: 0.5 },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealGroup({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.1 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
}) {
  const directionMap = {
    up: { y: 24, x: 0 },
    left: { y: 0, x: -30 },
    right: { y: 0, x: 30 },
  };
  const offset = directionMap[direction];

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: offset.y, x: offset.x, filter: "blur(4px)" },
        visible: { opacity: 1, y: 0, x: 0, filter: "blur(0px)" },
      }}
      transition={{
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        filter: { duration: 0.4 },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

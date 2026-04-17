"use client";

import * as React from "react";
import { motion, type Variants, type HTMLMotionProps } from "framer-motion";

type Direction = "up" | "down" | "left" | "right" | "none";

type ScrollRevealProps = HTMLMotionProps<"div"> & {
  delay?: number;
  direction?: Direction;
  distance?: number;
  as?: keyof typeof motion;
  once?: boolean;
};

export function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  distance = 24,
  once = true,
  className,
  ...rest
}: ScrollRevealProps) {
  const offset =
    direction === "up"
      ? { x: 0, y: distance }
      : direction === "down"
      ? { x: 0, y: -distance }
      : direction === "left"
      ? { x: distance, y: 0 }
      : direction === "right"
      ? { x: -distance, y: 0 }
      : { x: 0, y: 0 };

  const variants: Variants = {
    hidden: { opacity: 0, ...offset },
    show: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
        delay,
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-80px" }}
      variants={variants}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

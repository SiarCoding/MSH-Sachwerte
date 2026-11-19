"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Framer "text roll" hover used by nav links + "Talk to us".
 * Two stacked copies inside an overflow-hidden box. On hover the visible copy slides up
 * out of view while the duplicate slides up from below (≈29px offset = line box + padding).
 * Extracted timing: spring, ~60% at 80ms, settled by ~200ms.
 *
 * Wrap the parent in <motion.* initial="rest" whileHover="hover"> to drive the variants.
 */
export function RollText({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn("relative block overflow-hidden", className)}>
      <motion.span
        className="block"
        variants={{ rest: { y: "0%" }, hover: { y: "-110%" } }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 block"
        variants={{ rest: { y: "110%" }, hover: { y: "0%" } }}
        transition={{ type: "spring", stiffness: 400, damping: 40 }}
      >
        {children}
      </motion.span>
    </span>
  );
}

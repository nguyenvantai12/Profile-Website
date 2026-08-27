"use client";

import { motion } from "framer-motion";

interface SkillBadgeProps {
  name: string;
  delay?: number;
}

export function SkillBadge({ name, delay = 0 }: SkillBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.3, delay }}
      whileHover={{ scale: 1.05, y: -2 }}
      className="inline-flex items-center px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-colors cursor-default text-sm md:text-base text-foreground"
    >
      {name}
    </motion.div>
  );
}

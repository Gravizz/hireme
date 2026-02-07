'use client';

import { motion } from 'framer-motion';

interface SectionDividerProps {
  variant?: 'gradient' | 'line' | 'dots';
}

export default function SectionDivider({ variant = 'gradient' }: SectionDividerProps) {
  if (variant === 'line') {
    return (
      <div className="w-full py-8">
        <div className="mx-auto h-px w-1/2 bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>
    );
  }

  if (variant === 'dots') {
    return (
      <div className="flex w-full items-center justify-center gap-2 py-8">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-primary/40"
            initial={{ opacity: 0.4 }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
          />
        ))}
      </div>
    );
  }

  // Default: gradient fade
  return (
    <div className="relative w-full py-12">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      <div className="mx-auto h-px w-2/3 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
    </div>
  );
}

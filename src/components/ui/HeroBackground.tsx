'use client';

import { motion } from 'framer-motion';

export default function HeroBackground() {
  return (
    <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden bg-background">
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>

      {/* Radial Gradient for Spotlight Effect */}
      <div className="absolute left-0 top-0 h-[500px] w-[500px] -translate-x-[30%] -translate-y-[20%] rounded-full bg-primary/20 opacity-50 blur-[100px]" />
      <div className="absolute right-0 bottom-0 h-[500px] w-[500px] translate-x-[30%] translate-y-[20%] rounded-full bg-blue-500/20 opacity-50 blur-[100px]" />
    </div>
  );
}

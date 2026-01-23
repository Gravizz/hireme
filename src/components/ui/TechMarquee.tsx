'use client';

import { motion } from 'framer-motion';
import { skillsData } from '@/utils/data';

export default function TechMarquee() {
  return (
    <div className="relative flex w-full overflow-hidden py-5 mask-gradient">
      {/* Gradient Masks */}
      <div className="absolute left-0 top-0 z-10 h-full w-20 bg-linear-to-r from-background to-transparent" />
      <div className="absolute right-0 top-0 z-10 h-full w-20 bg-linear-to-l from-background to-transparent" />

      {/* Marquee Track */}
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: [0, -1000] }} // Adjust value based on content width
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 30, // Slower duration for elegance
        }}
      >
        {/* Render skills twice for seamless loop */}
        {[...skillsData, ...skillsData].map((skill, index) => {
          const Icon = skill.icon;
          return (
            <div
              key={`${skill.id}-${index}`}
              className="flex items-center gap-2 group"
            >
              <Icon className="text-2xl text-muted-foreground transition-colors group-hover:text-primary" />
              <span className="text-sm font-semibold text-muted-foreground group-hover:text-foreground">
                {skill.name}
              </span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

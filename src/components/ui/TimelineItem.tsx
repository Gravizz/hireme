'use client';

import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string | null;
  highlights: string[];
  skills: string[];
  isCurrent: boolean;
}

interface TimelineItemProps {
  data: Experience;
  isLast: boolean;
}

export default function TimelineItem({ data, isLast }: TimelineItemProps) {
  return (
    <div className="relative pl-8 sm:pl-12 py-2 group">
      {/* Timeline Line (Vertical) */}
      {!isLast && (
        <div 
          className="absolute left-[3px] sm:left-[11px] top-10 h-full w-[2px] bg-border group-hover:bg-primary/30 transition-colors duration-300"
          aria-hidden="true"
        />
      )}

      {/* Timeline Node (Dot) */}
      <div 
        className={`absolute left-[-4px] sm:left-[2px] top-1.5 h-4 w-4 sm:h-5 sm:w-5 rounded-full border-4 border-background transition-all duration-300 group-hover:scale-125 group-hover:border-primary/20 ${
          data.isCurrent ? 'bg-primary shadow-[0_0_0_4px_rgba(var(--primary),0.2)]' : 'bg-muted-foreground/30 group-hover:bg-primary'
        }`}
      />

      {/* Content Card */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`relative flex flex-col gap-2 rounded-2xl border border-border/50 bg-card/30 p-5 sm:p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:bg-card/50 hover:shadow-md hover:border-primary/20 ${
          data.isCurrent ? 'ring-1 ring-primary/20' : ''
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
          <div>
            <h4 className="text-xl font-bold text-foreground">{data.company}</h4>
            <h5 className="text-lg font-medium text-primary/90">{data.role}</h5>
          </div>
          <span className="text-sm font-medium text-muted-foreground whitespace-nowrap bg-secondary/50 px-3 py-1 rounded-full self-start sm:self-center">
            {data.period}
          </span>
        </div>

        {data.description && (
          <p className="text-muted-foreground mt-2 text-sm sm:text-base">{data.description}</p>
        )}

        {data.highlights.length > 0 && (
          <ul className="list-disc list-outside ml-4 mt-3 space-y-2 text-sm text-muted-foreground">
            {data.highlights.map((highlight, index) => (
              <li key={index}>
                <span className="text-foreground/80">{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        {data.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border/40">
            {data.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-secondary/40 px-2.5 py-1 text-xs font-medium text-secondary-foreground border border-transparent hover:border-primary/20 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}

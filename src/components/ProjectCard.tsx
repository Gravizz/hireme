'use client';


import Link from 'next/link';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  name: string;
  type: string;
  feature: string;
  tools: string[];
  description: string;
  link: string;
}

export default function ProjectCard({
  name,
  type,
  tools,
  description,
  link,
}: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-lg hover:border-primary/50"
    >
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            {name}
          </h3>
          <span className="shrink-0 rounded-full bg-secondary/50 px-2 py-1 text-xs font-medium text-secondary-foreground ring-1 ring-inset ring-gray-500/10 whitespace-nowrap">
            {type === 'front'
              ? 'Frontend'
              : type === 'back'
                ? 'Backend'
                : 'Full Stack'}
          </span>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          {tools.map((tool) => (
            <span
              key={tool}
              className="inline-flex items-center rounded-md bg-secondary/50 px-2 py-1 text-xs font-medium text-secondary-foreground ring-1 ring-inset ring-gray-500/10"
            >
              {tool}
            </span>
          ))}
        </div>

        <p className="mb-4 line-clamp-3 text-sm text-muted-foreground flex-1">
          {description}
        </p>

        <div className="mt-auto pt-4 border-t border-border">
          <Link
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80"
          >
            View Project <ExternalLink size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

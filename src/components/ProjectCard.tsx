'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

interface ProjectCardProps {
  name: string;
  imageUrl: string;
  type: string;
  feature: string;
  tools: string[];
  description: string;
  link: string;
}

export default function ProjectCard({
  name,
  imageUrl,
  type,
  feature,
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
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {imageUrl ? (
          // Note: In a real app, use next/image. For now using img tag if external generic placeholder or properly configure domains
          // Using standard img tag for simplicity with placeholders, but wrapped for styling
          <img
            src={imageUrl}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gray-200 text-gray-400">
            No Image
          </div>
        )}
        <div className="absolute top-2 right-2 rounded-full bg-background/90 px-2 py-1 text-xs font-semibold text-foreground shadow-sm backdrop-blur-sm">
          {type === 'front'
            ? 'Frontend'
            : type === 'back'
              ? 'Backend'
              : 'Full Stack'}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 text-xl font-bold text-foreground group-hover:text-primary transition-colors">
          {name}
        </h3>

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
            Viwe Project <ExternalLink size={14} />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

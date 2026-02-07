'use client';

import { motion } from 'framer-motion';

interface SectionHeaderProps {
  title: string;
  highlight: string;
  highlightPosition?: 'before' | 'after';
  subtitle?: string;
  align?: 'left' | 'center';
}

export default function SectionHeader({
  title,
  highlight,
  highlightPosition = 'before',
  subtitle,
  align = 'left',
}: SectionHeaderProps) {
  const alignmentClass = align === 'center' ? 'text-center' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-12 ${alignmentClass}`}
    >
      <h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
        {highlightPosition === 'before' ? (
          <>
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-amber-600">
              {highlight}
            </span>{' '}
            {title}
          </>
        ) : (
          <>
            {title}{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-amber-600">
              {highlight}
            </span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-lg text-muted-foreground ${align === 'center' ? 'mx-auto' : ''} max-w-lg`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

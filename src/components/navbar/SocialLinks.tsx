'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SocialLink {
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  label: string;
}

const socialLinks: SocialLink[] = [
  { icon: Github, href: 'https://github.com/gravizz', label: 'GitHub' },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/preechapong-khanmajan-8192182aa',
    label: 'LinkedIn',
  },
  { icon: Mail, href: 'mailto:peeke0rr@gmail.com', label: 'Email' },
];

interface SocialLinksProps {
  className?: string;
  delay?: number;
}

export default function SocialLinks({ className, delay = 0.6 }: SocialLinksProps) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      {socialLinks.map((link, index) => (
        <motion.a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-muted-foreground transition-all hover:bg-white/10 hover:text-primary"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: delay + index * 0.05 }}
          aria-label={link.label}
        >
          <link.icon className="h-5 w-5" />
        </motion.a>
      ))}
    </div>
  );
}

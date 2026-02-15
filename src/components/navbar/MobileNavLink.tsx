'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { type NavItem } from './NavItems';

interface MobileNavLinkProps {
  item: NavItem;
  index: number;
  isActive: boolean;
  isHovered: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const itemVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 15,
    },
  },
  exit: {
    opacity: 0,
    y: -20,
    filter: 'blur(10px)',
    transition: { duration: 0.2 },
  },
};

export default function MobileNavLink({
  item,
  index,
  isActive,
  isHovered,
  onHoverStart,
  onHoverEnd,
  onClick,
}: MobileNavLinkProps) {
  return (
    <motion.div
      variants={itemVariants}
      onHoverStart={onHoverStart}
      onHoverEnd={onHoverEnd}
      className="relative"
    >
      <Link
        href={item.path}
        onClick={onClick}
        className="group relative block py-4"
      >
        {
/* Hover Background */
        }
        <motion.div
          className="absolute inset-0 -mx-4 rounded-2xl bg-white/5"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{
            opacity: isHovered ? 1 : 0,
            scale: isHovered ? 1 : 0.95,
          }}
          transition={{ duration: 0.2 }}
        />

        <div className="relative flex items-center justify-between">
          <div className="flex items-baseline gap-4">
            <span className="text-xs font-mono text-muted-foreground/40 tabular-nums">
              0{index + 1}
            </span>
            <div>
              <h2
                className={cn(
                  'text-4xl sm:text-5xl font-bold tracking-tight transition-colors duration-300',
                  isActive ? 'text-primary' : 'text-foreground',
                  isHovered && !isActive && 'text-primary/80'
                )}
              >
                {item.name}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground/60">{item.subtitle}</p>
            </div>
          </div>

          <motion.div
            className="text-muted-foreground/40"
            animate={{
              x: isHovered ? 4 : 0,
              opacity: isHovered ? 1 : 0.4,
            }}
            transition={{ duration: 0.2 }}
          >
            <ArrowUpRight className="h-6 w-6" />
          </motion.div>
        </div>

        {
/* Active Indicator */
        }
        {isActive && (
          <motion.div
            layoutId="mobile-nav-indicator"
            className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 rounded-full bg-primary"
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 30,
            }}
          />
        )}
      </Link>
    </motion.div>
  );
}

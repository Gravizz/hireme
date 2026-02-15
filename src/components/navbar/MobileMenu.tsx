'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from '../ThemeToggle';
import MobileNavLink from './MobileNavLink';
import SocialLinks from './SocialLinks';
import { navItems } from './NavItems';

interface MobileMenuProps {
  isOpen: boolean;
  activeSection: string;
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, path: string) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.05,
      staggerDirection: -1,
    },
  },
};

function AnimatedBackground() {
  return (
    <>
      <motion.div
        className="absolute top-1/4 left-1/2 w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, var(--primary) 0%, transparent 70%)',
          opacity: 0.08,
          filter: 'blur(60px)',
        }}
        animate={{
          x: ['-50%', '-45%', '-55%', '-50%'],
          y: ['-50%', '-55%', '-45%', '-50%'],
          scale: [1, 1.1, 0.95, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full"
        style={{
          background: 'radial-gradient(circle, var(--secondary) 0%, transparent 70%)',
          opacity: 0.06,
          filter: 'blur(40px)',
        }}
        animate={{
          x: ['0%', '10%', '-10%', '0%'],
          y: ['0%', '-10%', '10%', '0%'],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(var(--foreground) 1px, transparent 1px),
            linear-gradient(90deg, var(--foreground) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />
    </>
  );
}

function MenuFooter() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.4 }}
      className="space-y-6"
    >
      {
/* Divider with Sparkle */
      }
      <div className="flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <Sparkles className="h-4 w-4 text-primary/50" />
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      {
/* Social & Theme */
      }
      <div className="flex items-center justify-between">
        <SocialLinks />
        <div className="flex items-center gap-3">
          <span className="text-xs text-muted-foreground/50 font-mono">Theme</span>
          <ThemeToggle />
        </div>
      </div>

      {
/* Copyright */
      }
      <p className="text-center text-xs text-muted-foreground/40 font-mono">
        © {new Date().getFullYear()} Gravizz.dev — All rights reserved
      </p>
    </motion.footer>
  );
}

export default function MobileMenu({ isOpen, activeSection, onNavClick }: MobileMenuProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-40 md:hidden overflow-hidden bg-background"
    >
      <AnimatedBackground />

      <div className="relative h-full flex flex-col pt-24 pb-8 px-8">
        {
/* Navigation Links */
        }
        <motion.nav
          className="flex-1 flex flex-col justify-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {navItems.map((item, index) => (
            <MobileNavLink
              key={item.path}
              item={item}
              index={index}
              isActive={activeSection === item.path}
              isHovered={hoveredIndex === index}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              onClick={(e) => onNavClick(e, item.path)}
            />
          ))}
        </motion.nav>

        <MenuFooter />
      </div>
    </motion.div>
  );
}

'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { navItems, type NavItem } from './NavItems';
import ThemeToggle from '../ThemeToggle';

interface DesktopNavProps {
  activeSection: string;
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, path: string) => void;
}

function NavLink({ 
  item, 
  isActive, 
  onClick 
}: { 
  item: NavItem; 
  isActive: boolean; 
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <Link
      href={item.path}
      onClick={onClick}
      className={cn(
        'relative px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:text-primary',
        isActive ? 'text-primary' : 'text-muted-foreground'
      )}
    >
      {item.name}
      {isActive && (
        <motion.div
          layoutId="navbar-indicator"
          className="absolute inset-0 -z-10 rounded-full bg-white/10 dark:bg-white/5"
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30,
          }}
        />
      )}
    </Link>
  );
}

export default function DesktopNav({ activeSection, onNavClick }: DesktopNavProps) {
  return (
    <div className="hidden md:flex md:items-center md:gap-8">
      <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1.5 backdrop-blur-md">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            item={item}
            isActive={activeSection === item.path}
            onClick={(e) => onNavClick(e, item.path)}
          />
        ))}
      </nav>
      <div className="border-l border-white/10 pl-6">
        <ThemeToggle />
      </div>
    </div>
  );
}

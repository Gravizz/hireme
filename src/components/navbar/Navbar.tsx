'use client';

import { usePathname } from 'next/navigation';
import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import NavLogo from './NavLogo';
import DesktopNav from './DesktopNav';
import MobileMenuToggle from './MobileMenuToggle';
import MobileMenu from './MobileMenu';
import { useScrollSpy } from './useScrollSpy';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { activeSection, scrolled } = useScrollSpy();

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const toggleMenu = useCallback(() => setIsOpen((prev) => !prev), []);
  const closeMenu = useCallback(() => setIsOpen(false), []);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
      e.preventDefault();
      closeMenu();

      // If not on homepage, navigate to homepage then scroll
      if (pathname !== '/') {
        window.location.href = `/${path}`;
        return;
      }

      const element = document.querySelector(path);
      if (element) {
        const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth',
        });
      }
    },
    [pathname, closeMenu]
  );

  const handleLogoClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      handleNavClick(e, '#hero');
    },
    [handleNavClick]
  );

  return (
    <>
      <nav
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out',
          scrolled || isOpen
            ? 'h-16 border-b border-white/10 bg-background/80 backdrop-blur-xl'
            : 'h-20 border-transparent bg-transparent'
        )}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="container mx-auto h-full px-6 md:px-12">
          <div className="flex h-full items-center justify-between">
            <NavLogo onClick={handleLogoClick} />
            <DesktopNav activeSection={activeSection} onNavClick={handleNavClick} />
            <MobileMenuToggle isOpen={isOpen} onClick={toggleMenu} />
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <MobileMenu
            isOpen={isOpen}
            activeSection={activeSection}
            onNavClick={handleNavClick}
          />
        )}
      </AnimatePresence>
    </>
  );
}

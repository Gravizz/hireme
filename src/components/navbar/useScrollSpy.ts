'use client';

import { useState, useEffect, useCallback } from 'react';
import { navItems } from './NavItems';

export function useScrollSpy() {
  const [activeSection, setActiveSection] = useState('#hero');
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    setScrolled(scrollY > 20);

    // Scroll Spy Logic
    const sections = navItems.map((item) => item.path.substring(1));

    // Check if we're at the bottom of the page
    if (scrollY + windowHeight >= documentHeight - 100) {
      setActiveSection(`#${sections[sections.length - 1]}`);
      return;
    }

    // Check from bottom to top to find the section that's most in view
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const element = document.getElementById(section);
      if (element) {
        const rect = element.getBoundingClientRect();
        if (rect.top <= 150) {
          setActiveSection(`#${section}`);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return { activeSection, scrolled };
}

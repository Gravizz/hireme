'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Github, Linkedin, Mail, ArrowUpRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import ThemeToggle from './ThemeToggle';

const navItems = [
  { name: 'Home', path: '#hero', subtitle: 'Start here' },
  { name: 'Projects', path: '#projects', subtitle: 'My work' },
  { name: 'Resume', path: '#resume', subtitle: 'Experience' },
  { name: 'Contact', path: '#contact', subtitle: 'Get in touch' },
];

const socialLinks = [
  { icon: Github, href: 'https://github.com/gravizz', label: 'GitHub' },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/preechapong-khanmajan-8192182aa',
    label: 'LinkedIn',
  },
  { icon: Mail, href: 'mailto:peeke0rr@gmail.com', label: 'Email' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#hero');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      setScrolled(scrollY > 20);

      // Scroll Spy Logic
      const sections = navItems.map((item) => item.path.substring(1));
      let currentSection = '#hero';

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
          // Section is active if its top is near the top of the viewport (navbar height + buffer)
          if (rect.top <= 150) {
            currentSection = `#${section}`;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (pathname !== '/') {
      // If not on homepage, navigate to homepage then scroll
      window.location.href = `/${path}`;
      return;
    }

    const element = document.querySelector(path);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.scrollY - 80; // Offset for navbar
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
      setActiveSection(path);
    }
  };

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

  return (
    <>
      <nav
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out',
          scrolled || isOpen
            ? 'h-16 border-b border-white/10 bg-background/80 backdrop-blur-xl'
            : 'h-20 border-transparent bg-transparent',
        )}
      >
        <div className="container mx-auto h-full px-6 md:px-12">
          <div className="flex h-full items-center justify-between">
            <Link
              href="/"
              className="group z-50 flex items-center gap-3"
              onClick={(e) => handleNavClick(e, '#hero')}
            >
              <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-primary/50 text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 group-hover:scale-110 group-hover:shadow-primary/40">
                <Terminal className="h-5 w-5" />
              </div>
              <span className="hidden text-lg font-bold tracking-tight sm:block">
                Gravizz<span className="text-primary">.dev</span>
              </span>
            </Link>

            <div className="hidden md:flex md:items-center md:gap-8">
              <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1.5 backdrop-blur-md">
                {navItems.map((item) => {
                  const isActive = activeSection === item.path;
                  return (
                    <Link
                      key={item.path}
                      href={item.path}
                      onClick={(e) => handleNavClick(e, item.path)}
                      className={cn(
                        'relative px-5 py-2.5 text-sm font-medium transition-all duration-300 hover:text-primary',
                        isActive ? 'text-primary' : 'text-muted-foreground',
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
                })}
              </div>
              <div className="border-l border-white/10 pl-6">
                <ThemeToggle />
              </div>
            </div>

            <button
              onClick={toggleMenu}
              className="z-50 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/20 active:scale-95 md:hidden"
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu className="h-5 w-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 md:hidden overflow-hidden"
          >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-background">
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
              
              {/* Grid Pattern */}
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
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col pt-24 pb-8 px-8">
              {/* Navigation Links */}
              <motion.nav
                className="flex-1 flex flex-col justify-center"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {navItems.map((item, index) => {
                  const isActive = activeSection === item.path;
                  const isHovered = hoveredIndex === index;
                  
                  return (
                    <motion.div
                      key={item.path}
                      variants={itemVariants}
                      onHoverStart={() => setHoveredIndex(index)}
                      onHoverEnd={() => setHoveredIndex(null)}
                      className="relative"
                    >
                      <Link
                        href={item.path}
                        onClick={(e) => handleNavClick(e, item.path)}
                        className="group relative block py-4"
                      >
                        {/* Hover Background */}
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
                                  isHovered && !isActive && 'text-primary/80',
                                )}
                              >
                                {item.name}
                              </h2>
                              <p className="mt-1 text-sm text-muted-foreground/60">
                                {item.subtitle}
                              </p>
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

                        {/* Active Indicator */}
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
                })}
              </motion.nav>

              {/* Footer */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="space-y-6"
              >
                {/* Divider with Sparkle */}
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  <Sparkles className="h-4 w-4 text-primary/50" />
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                </div>

                {/* Social & Theme */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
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
                        transition={{ delay: 0.6 + index * 0.05 }}
                      >
                        <link.icon className="h-5 w-5" />
                        <span className="sr-only">{link.label}</span>
                      </motion.a>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground/50 font-mono">Theme</span>
                    <ThemeToggle />
                  </div>
                </div>

                {/* Copyright */}
                <p className="text-center text-xs text-muted-foreground/40 font-mono">
                  © {new Date().getFullYear()} Gravizz.dev — All rights reserved
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

'use client';

import Link from 'next/link';
import { Terminal } from 'lucide-react';

interface NavLogoProps {
  onClick: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export default function NavLogo({ onClick }: NavLogoProps) {
  return (
    <Link
      href="/"
      className="group z-50 flex items-center gap-3"
      onClick={onClick}
    >
      <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary via-primary/80 to-primary/50 text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 group-hover:scale-110 group-hover:shadow-primary/40">
        <Terminal className="h-5 w-5" />
      </div>
      <span className="hidden text-lg font-bold tracking-tight sm:block">
        Gravizz<span className="text-primary">.dev</span>
      </span>
    </Link>
  );
}

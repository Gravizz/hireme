import Image from 'next/image';
import Link from 'next/link';
import HeroBackground from '@/components/ui/HeroBackground';
import Typewriter from '@/components/ui/Typewriter';
import TechMarquee from '@/components/ui/TechMarquee';

import { ArrowRight, Download } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative flex h-full flex-col overflow-hidden bg-background font-sans selection:bg-primary/30">
      <HeroBackground />

      <main className="flex flex-1 flex-col">
        {/* HERO SECTION */}
        <section className="relative flex h-full w-full items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="container mx-auto flex flex-col-reverse items-center justify-between gap-12 md:flex-row lg:gap-20">
            {/* Left Side: Text Content */}
            <div className="flex w-full flex-col items-center text-center md:items-start md:text-left md:w-1/2 z-10 space-y-8">
              {/* Status Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-md shadow-sm transition-all hover:bg-primary/10">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary"></span>
                </span>
                Available for new projects
              </div>

              {/* Headline */}
              <div className="space-y-4">
                <h1 className="text-4xl font-black tracking-tighter text-foreground sm:text-6xl md:text-7xl lg:text-8xl leading-[1.1]">
                  Building <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-amber-500 to-amber-600 animate-gradient-x">
                    Scalable
                  </span>{' '}
                  <br />
                  Future Systems
                </h1>

                {/* Typewriter */}
                <div className="h-8 text-xl font-medium text-muted-foreground sm:text-2xl md:text-3xl">
                  I am a{' '}
                  <span className="text-foreground">
                    <Typewriter
                      words={[
                        'Full Stack Developer',
                        'Industrial IoT Architect',
                        'Microservices Expert',
                      ]}
                    />
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="max-w-lg text-base text-muted-foreground/90 sm:text-lg md:leading-relaxed">
                Specializing in high-performance web architecture, real-time
                data processing, and crafting enterprise-grade industrial
                solutions that stand the test of time.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col w-full sm:flex-row gap-4 justify-center md:justify-start">
                <Link
                  href="/project"
                  className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:scale-105 active:scale-95"
                >
                  View Projects
                  <ArrowRight
                    size={20}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  href="/resume"
                  className="group inline-flex h-14 items-center justify-center gap-2 rounded-full border border-input bg-background/50 px-8 text-base font-medium backdrop-blur-sm transition-all hover:bg-accent hover:border-primary/30 active:scale-95"
                >
                  <Download
                    size={20}
                    className="text-muted-foreground group-hover:text-foreground transition-colors"
                  />
                  Download CV
                </Link>
              </div>
            </div>

            {/* Right Side: Profile Visual */}
            <div className="relative flex w-full justify-center md:w-1/2 md:justify-end z-10">
              <div className="relative aspect-square w-full max-w-[320px] md:max-w-[400px] lg:max-w-[500px]">
                {/* Abstract Decorative Elements */}
                <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-primary/20 blur-[100px] opacity-60"></div>
                <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-64 w-64 rounded-full bg-blue-500/20 blur-[100px] opacity-60"></div>

                {/* Main Image Container */}
                <div className="relative h-full w-full overflow-hidden rounded-4xl border border-white/10 bg-linear-to-b from-white/5 to-transparent backdrop-blur-xl shadow-2xl transition-all hover:border-primary/20 hover:shadow-primary/10">
                  <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"></div>

                  <Image
                    src="/images/pic-1.jpg"
                    alt="Preechapong Khanmajan"
                    fill
                    className="object-cover object-top transition-transform duration-700 hover:scale-105"
                    priority
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />

                  {/* Floating Stats Card */}
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/10 bg-black/40 p-4 backdrop-blur-md">
                    <div className="grid grid-cols-3 divide-x divide-white/10">
                      <div className="px-2 text-center">
                        <div className="text-xl font-bold text-white">
                          150K+
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-white/60">
                          LOC
                        </div>
                      </div>
                      <div className="px-2 text-center">
                        <div className="text-xl font-bold text-white">10+</div>
                        <div className="text-[10px] uppercase tracking-wider text-white/60">
                          Services
                        </div>
                      </div>
                      <div className="px-2 text-center">
                        <div className="text-xl font-bold text-white">
                          99.9%
                        </div>
                        <div className="text-[10px] uppercase tracking-wider text-white/60">
                          Uptime
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE SECTION */}
        <section className="w-full border-y border-border/40 bg-background/50 backdrop-blur-sm">
          <div className="py-6">
            <TechMarquee />
          </div>
        </section>
      </main>
    </div>
  );
}

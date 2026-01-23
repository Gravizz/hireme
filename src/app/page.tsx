import Image from 'next/image';
import Link from 'next/link';
import HeroBackground from '@/components/ui/HeroBackground';
import Typewriter from '@/components/ui/Typewriter';
import TechMarquee from '@/components/ui/TechMarquee';
import StatCounter from '@/components/ui/StatCounter';
import { ArrowRight, Code, Database, Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden">
      <HeroBackground />

      <div className="container mx-auto flex flex-col items-center justify-center gap-12 px-4 py-16 md:flex-row md:justify-between md:py-24">
        {/* Left Side: Text Content */}
        <div className="flex w-full flex-col items-center text-center md:w-1/2 md:items-start md:text-left z-10">
          <div className="mb-4 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
            <span className="mr-2 flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
            Available for new projects
          </div>

          <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            Building{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-amber-600">
              Scalable
            </span>{' '}
            <br />
            Future Systems
          </h1>

          <div className="mb-8 text-xl font-medium text-muted-foreground md:text-2xl h-8">
            I am a{' '}
            <Typewriter
              words={[
                'Full Stack Developer',
                'Industrial IoT Architect',
                'Microservices Expert',
              ]}
            />
          </div>

          <p className="mb-8 max-w-lg text-base text-muted-foreground leading-relaxed">
            Specializing in high-performance web architecture, real-time data
            processing (MQTT/SSE), and enterprise-grade industrial solutions
            using <strong>Next.js</strong>, <strong>Python</strong>, and{' '}
            <strong>Go</strong>.
          </p>

          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            <Link
              href="/project"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:scale-105 hover:shadow-xl hover:shadow-primary/30"
            >
              View Projects{' '}
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href="/resume"
              className="inline-flex h-12 items-center justify-center rounded-full border border-input bg-background/50 px-8 text-base font-medium backdrop-blur-sm transition-all hover:bg-accent hover:text-accent-foreground hover:border-primary/50"
            >
              Resume
            </Link>
          </div>
        </div>

        {/* Right Side: Profile Card (Glassmorphism) */}
        <div className="w-full md:w-1/2 flex justify-center md:justify-end z-10">
          <div className="relative group w-full max-w-sm">
            {/* Decorative blob behind */}
            <div className="absolute inset-0 bg-linear-to-tr from-primary to-purple-500 opacity-20 blur-3xl rounded-full transform group-hover:scale-110 transition-transform duration-700"></div>

            <div className="relative flex flex-col items-center rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl transition-all hover:border-white/20 dark:bg-black/20 dark:border-white/5">
              <div className="relative mb-6 h-40 w-40 overflow-hidden rounded-full border-4 border-background/50 shadow-inner ring-2 ring-primary/20 bg-background">
                <Image
                  src="/images/pic-1.jpg"
                  alt="Preechapong Khanmajan"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  priority
                />
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Preechapong Khanmajan
              </h2>
              <p className="mb-6 text-sm font-medium text-primary">
                Senior Full Stack Developer
              </p>

              {/* Stats Grid */}
              <div className="grid w-full grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <StatCounter value={150} suffix="K+" label="LOC" />
                <StatCounter value={10} suffix="+" label="Services" />
                <StatCounter value={99.9} suffix="%" label="Uptime" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Marquee */}
      <div className="w-full border-y border-white/5 bg-background/30 backdrop-blur-sm md:py-2">
        <TechMarquee />
      </div>
    </div>
  );
}

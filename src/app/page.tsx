import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-12 px-4 py-16 md:flex-row md:py-0">
      {/* Profile Section */}
      <div className="flex w-full flex-col items-center rounded-2xl border border-border bg-card p-8 shadow-sm transition-all hover:shadow-md md:w-1/3 max-w-sm">
        <div className="relative mb-6 h-48 w-48 overflow-hidden rounded-full border-4 border-background shadow-xl ring-2 ring-primary/20">
          <Image
            src="/images/pic-1.jpg"
            alt="Preechapong Khanmajan"
            fill
            className="object-cover"
            priority
          />
        </div>
        <h2 className="mb-2 text-2xl font-bold tracking-tight text-foreground">
          Preechapong Khanmajan
        </h2>
        <p className="mb-6 text-base font-medium text-primary">
          Full Stack Developer
        </p>

        {/* Stats Row */}
        <div className="flex w-full justify-around border-t border-border pt-6">
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold text-foreground">150K+</span>
            <span className="text-xs text-muted-foreground">LOC</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold text-foreground">10+</span>
            <span className="text-xs text-muted-foreground">Services</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold text-foreground">99.9%</span>
            <span className="text-xs text-muted-foreground">Uptime</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex w-full flex-col items-center text-center md:w-1/2 md:items-start md:text-left md:pl-8">
        <h1 className="mb-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Full Stack Developer
        </h1>
        <p className="mb-8 text-xl font-medium text-muted-foreground md:text-2xl">
          Specializing in Microservices, Real-time Systems (MQTT/SSE), and
          Industrial IoT.
        </p>

        <p className="mb-8 max-w-lg text-base text-muted-foreground">
          I build scalable enterprise applications with <strong>Next.js</strong>
          , <strong>Python</strong>, and <strong>Go</strong>. Passionate about
          clean code, high-performance architecture, and delivering robust
          solutions.
        </p>

        <div className="flex flex-wrap justify-center gap-4 md:justify-start">
          <Link
            href="/resume"
            className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-base font-semibold text-primary-foreground shadow-md transition-all hover:bg-primary/90 hover:scale-105"
          >
            View Experience
          </Link>
          <Link
            href="/project"
            className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-8 text-base font-medium shadow-sm transition-all hover:bg-accent hover:text-accent-foreground hover:scale-105"
          >
            See Projects
          </Link>
        </div>
      </div>
    </div>
  );
}

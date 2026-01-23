import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-10 px-4 py-10 md:flex-row md:py-0">
      {/* Profile Section */}
      <div className="flex w-full flex-col items-center rounded-2xl border border-border bg-card p-8 shadow-sm transition-all hover:shadow-md md:w-1/3 max-w-sm">
        <div className="relative mb-6 h-40 w-40 overflow-hidden rounded-full border-4 border-background shadow-inner">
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
        <p className="mb-6 text-sm font-medium text-muted-foreground">
          Software Developer
        </p>

        {/* Social Links Placeholder - consistent with previous design */}
        {/* <div className="flex gap-4">...</div> */}
      </div>

      {/* Content Section */}
      <div className="flex w-full flex-col items-center text-center md:w-1/2 md:items-start md:text-left md:pl-8">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Hello
        </h1>
        <p className="mb-6 text-xl font-medium text-muted-foreground">
          Here&apos;s who I am & what I do
        </p>

        <div className="mb-8 flex flex-wrap justify-center gap-4 md:justify-start">
          <Link
            href="/resume"
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            Resume
          </Link>
          <Link
            href="/project"
            className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            Projects
          </Link>
        </div>

        <p className="max-w-md text-base text-muted-foreground">
          I&apos;m a keen software developer who loves learning and always
          delivers quality results with genuine enthusiasm. I&apos;m excited
          about contributing to innovative projects.
        </p>
      </div>
    </div>
  );
}

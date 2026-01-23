import Link from 'next/link';
import HeroBackground from '@/components/ui/HeroBackground';
import { Mail, Phone, Github, Linkedin, Send } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-background font-sans selection:bg-primary/30">
      <HeroBackground />

      <main className="flex flex-1 flex-col items-center justify-center">
        <section className="container mx-auto px-4 py-24">
          <div className="mb-16 text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Let&apos;s{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-amber-600 animate-gradient-x">
                Collaborate
              </span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Whether you have a project in mind or just want to say hi, my
              inbox is always open.
            </p>
          </div>

          <div className="mx-auto max-w-5xl rounded-3xl border border-border/50 bg-card/30 p-8 shadow-sm backdrop-blur-sm md:p-12">
            <div className="grid gap-12 lg:grid-cols-2">
              {/* Contact Info */}
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Send size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Contact Me</h3>
                    <p className="text-sm text-muted-foreground">
                      Available for freelance & full-time roles.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <a
                    href="tel:+66956163515"
                    className="group flex items-center gap-4 rounded-2xl border border-transparent bg-secondary/50 p-4 transition-all hover:bg-secondary hover:border-primary/10 hover:shadow-md"
                  >
                    <div className="rounded-full bg-background p-3 text-primary shadow-sm transition-transform group-hover:scale-110">
                      <Phone size={20} />
                    </div>
                    <div>
                      <span className="block text-sm font-medium text-muted-foreground">
                        Phone
                      </span>
                      <span className="block text-lg font-semibold text-foreground">
                        +66 95-616-3515
                      </span>
                    </div>
                  </a>

                  <a
                    href="mailto:peeke0rr@gmail.com"
                    className="group flex items-center gap-4 rounded-2xl border border-transparent bg-secondary/50 p-4 transition-all hover:bg-secondary hover:border-primary/10 hover:shadow-md"
                  >
                    <div className="rounded-full bg-background p-3 text-primary shadow-sm transition-transform group-hover:scale-110">
                      <Mail size={20} />
                    </div>
                    <div>
                      <span className="block text-sm font-medium text-muted-foreground">
                        Email
                      </span>
                      <span className="block text-lg font-semibold text-foreground">
                        peeke0rr@gmail.com
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              {/* Social Connect */}
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                    <Linkedin size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Socials</h3>
                    <p className="text-sm text-muted-foreground">
                      Follow my journey and latest work.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Link
                    href="https://github.com"
                    target="_blank"
                    className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-border/50 bg-card p-8 transition-all hover:border-primary/50 hover:shadow-lg hover:-translate-y-1"
                  >
                    <Github
                      size={32}
                      className="text-foreground transition-colors group-hover:text-primary"
                    />
                    <span className="font-semibold">GitHub</span>
                  </Link>
                  <Link
                    href="https://linkedin.com"
                    target="_blank"
                    className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-border/50 bg-card p-8 transition-all hover:border-blue-500/50 hover:shadow-lg hover:-translate-y-1"
                  >
                    <Linkedin
                      size={32}
                      className="text-foreground transition-colors group-hover:text-blue-500"
                    />
                    <span className="font-semibold">LinkedIn</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

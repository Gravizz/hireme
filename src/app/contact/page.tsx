'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  Facebook,
  Linkedin,
  Instagram,
  Github,
  Send,
} from 'lucide-react';
import HeroBackground from '@/components/ui/HeroBackground';

export default function Contact() {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] w-full flex items-center justify-center">
      <HeroBackground />

      <div className="container mx-auto px-4 py-12 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-4xl"
        >
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              Get in{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-amber-600">
                Touch
              </span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Have a project in mind or want to discuss the latest in Industrial
              IoT?
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Contact Details */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md dark:bg-black/20">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary">
                  <Send size={20} />
                </div>
                <h2 className="text-2xl font-bold text-foreground">
                  Contact Info
                </h2>
              </div>

              <div className="space-y-6">
                <div className="group flex items-start gap-4 rounded-xl border border-transparent p-4 transition-all hover:bg-white/5 hover:border-white/10">
                  <div className="rounded-full bg-background p-3 text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Call</h3>
                    <p className="text-muted-foreground">+66 95-616-3515</p>
                  </div>
                </div>

                <div className="group flex items-start gap-4 rounded-xl border border-transparent p-4 transition-all hover:bg-white/5 hover:border-white/10">
                  <div className="rounded-full bg-background p-3 text-primary shadow-sm group-hover:scale-110 transition-transform">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground">Email</h3>
                    <a
                      href="mailto:peeke0rr@gmail.com"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      peeke0rr@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md dark:bg-black/20">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/20 text-blue-500">
                  <Github size={20} />
                </div>
                <h2 className="text-2xl font-bold text-foreground">Socials</h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Link
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-white/5 p-4 transition-all hover:bg-blue-600/10 hover:border-blue-600/20"
                >
                  <Facebook
                    size={28}
                    className="text-muted-foreground transition-colors group-hover:text-blue-600"
                  />
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-blue-600">
                    Facebook
                  </span>
                </Link>

                <Link
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-white/5 p-4 transition-all hover:bg-blue-700/10 hover:border-blue-700/20"
                >
                  <Linkedin
                    size={28}
                    className="text-muted-foreground transition-colors group-hover:text-blue-700"
                  />
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-blue-700">
                    LinkedIn
                  </span>
                </Link>

                <Link
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-white/5 p-4 transition-all hover:bg-pink-600/10 hover:border-pink-600/20"
                >
                  <Instagram
                    size={28}
                    className="text-muted-foreground transition-colors group-hover:text-pink-600"
                  />
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-pink-600">
                    Instagram
                  </span>
                </Link>

                <Link
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col items-center justify-center gap-2 rounded-xl border border-white/5 p-4 transition-all hover:bg-gray-500/10 hover:border-gray-500/20"
                >
                  <Github
                    size={28}
                    className="text-muted-foreground transition-colors group-hover:text-foreground"
                  />
                  <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground">
                    GitHub
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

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
} from 'lucide-react';

export default function Contact() {
  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] items-center justify-center px-4 py-12 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-3xl space-y-8"
      >
        <div className="text-center">
          <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Contact Information
          </h1>
          <p className="text-muted-foreground">
            Feel free to reach out to me through any of the channels below.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Contact Details */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:border-primary/50 hover:shadow-md">
            <h2 className="mb-6 text-xl font-semibold text-primary">
              Get in Touch
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="rounded-full bg-primary/10 p-2 text-primary">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="font-medium text-foreground">Call</h3>
                  <p className="text-muted-foreground">+66 95-616-3515</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="rounded-full bg-primary/10 p-2 text-primary">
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
          <div className="rounded-xl border border-border bg-card p-6 shadow-sm transition-all hover:border-primary/50 hover:shadow-md">
            <h2 className="mb-6 text-xl font-semibold text-primary">
              Follow Me
            </h2>
            <div className="flex flex-col gap-4">
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-lg border border-transparent p-2 transition-colors hover:bg-accent"
              >
                <div className="rounded-full bg-blue-100 p-2 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                  <Facebook size={20} />
                </div>
                <span className="font-medium text-muted-foreground group-hover:text-foreground">
                  Facebook
                </span>
              </Link>

              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-lg border border-transparent p-2 transition-colors hover:bg-accent"
              >
                <div className="rounded-full bg-blue-100 p-2 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                  <Linkedin size={20} />
                </div>
                <span className="font-medium text-muted-foreground group-hover:text-foreground">
                  LinkedIn
                </span>
              </Link>

              <Link
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-lg border border-transparent p-2 transition-colors hover:bg-accent"
              >
                <div className="rounded-full bg-pink-100 p-2 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400">
                  <Instagram size={20} />
                </div>
                <span className="font-medium text-muted-foreground group-hover:text-foreground">
                  Instagram
                </span>
              </Link>

              <Link
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-lg border border-transparent p-2 transition-colors hover:bg-accent"
              >
                <div className="rounded-full bg-gray-100 p-2 text-gray-900 dark:bg-gray-800 dark:text-gray-100">
                  <Github size={20} />
                </div>
                <span className="font-medium text-muted-foreground group-hover:text-foreground">
                  GitHub
                </span>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

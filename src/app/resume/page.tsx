'use client';

import Image from 'next/image';
import { skillsData } from '@/utils/data';
import { motion } from 'framer-motion';

export default function Resume() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:px-8">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="space-y-12"
      >
        {/* Work Experience Section */}
        <motion.section
          variants={itemVariants}
          className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8"
        >
          <h2 className="mb-8 text-center text-2xl font-bold tracking-widest text-primary md:text-3xl">
            W O R K &nbsp; E X P E R I E N C E
          </h2>

          <div className="space-y-10">
            {/* WMA Project - Highlighted */}
            <div className="space-y-4 rounded-lg bg-accent/30 p-6 border border-accent">
              <div className="flex flex-col justify-between sm:flex-row sm:items-center">
                <h3 className="text-xl font-bold text-foreground">
                  Full Stack Developer
                </h3>
                <span className="font-medium text-primary">
                  Key Achievement
                </span>
              </div>
              <p className="font-medium text-muted-foreground">
                Industrial IoT Management System (Wastewater Management
                Application)
              </p>

              <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                <li>
                  <strong className="text-foreground">Scale:</strong>{' '}
                  Architected and developed a massive system with{' '}
                  <strong>150,000+ lines of code</strong> serving 5+ production
                  facilities.
                </li>
                <li>
                  <strong className="text-foreground">Backend:</strong> Designed{' '}
                  <strong>10+ microservices</strong> using{' '}
                  <strong>Python FastAPI</strong> and <strong>Go</strong>{' '}
                  (Inventory, PM Task services).
                </li>
                <li>
                  <strong className="text-foreground">Frontend:</strong> Built
                  comprehensive <strong>React/TypeScript</strong> SPA with
                  real-time Dashboard using <strong>MQTT</strong> and{' '}
                  <strong>Server-Sent Events (SSE)</strong> for sub-second
                  updates.
                </li>
                <li>
                  <strong className="text-foreground">Infrastructure:</strong>{' '}
                  Manged <strong>Docker</strong> containerization,{' '}
                  <strong>MongoDB</strong> clustering, and{' '}
                  <strong>Redis</strong> caching for high availability (99.9%
                  uptime).
                </li>
              </ul>

              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  'React',
                  'TypeScript',
                  'Python',
                  'Go',
                  'Docker',
                  'MQTT',
                  'MongoDB',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-background px-2 py-1 text-xs font-semibold text-primary shadow-sm border border-border"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-border" />

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-foreground">
                Delivery Officer
              </h3>
              <div className="flex flex-col justify-between text-sm text-muted-foreground sm:flex-row">
                <span className="font-medium">
                  DEEJING AGRICULTURE 999 CO., LTD.
                </span>
                <span>2022 - 2023</span>
              </div>
              <ul className="list-inside list-disc space-y-1 text-muted-foreground">
                <li>
                  Managed delivery of 10 tonnes/day of agricultural supplies to
                  100+ farms.
                </li>
                <li>Replanned journey to reduce delivery time by 15%.</li>
              </ul>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-foreground">
                Assistant Military Officer
              </h3>
              <div className="flex flex-col justify-between text-sm text-muted-foreground sm:flex-row">
                <span className="font-medium">29TH MILITARY DISTRICT</span>
                <span>2019 - 2020</span>
              </div>
              <ul className="list-inside list-disc space-y-1 text-muted-foreground">
                <li>Planned guard shift allocation for 300 soldiers.</li>
                <li>
                  Maintained records of staffing for military force readiness.
                </li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* Skills Section */}
        <motion.section
          variants={itemVariants}
          className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8"
        >
          <h2 className="mb-8 text-center text-2xl font-bold tracking-widest text-primary md:text-3xl">
            S K I L L S
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {skillsData.map((skill) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.id}
                  className="group flex flex-col items-center justify-center gap-3 rounded-lg border border-border bg-background p-4 transition-colors hover:border-primary/50 hover:bg-accent"
                >
                  <div
                    className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white p-2 text-2xl ring-1 ring-border shadow-sm dark:bg-zinc-800"
                    style={{ color: skill.color }}
                  >
                    <Icon />
                  </div>
                  <span className="text-sm font-medium text-foreground group-hover:text-primary">
                    {skill.name}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Education Section */}
        <motion.section
          variants={itemVariants}
          className="rounded-xl border border-border bg-card p-6 shadow-sm md:p-8"
        >
          <h2 className="mb-8 text-center text-2xl font-bold tracking-widest text-primary md:text-3xl">
            E D U C A T I O N
          </h2>

          <div className="space-y-8">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-foreground">
                Full-Stack Software Development
              </h3>
              <p className="font-medium text-primary">TechUp Coding Bootcamp</p>
              <p className="text-sm text-muted-foreground">
                November 2023 - March 2024
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-foreground">
                Political Science
              </h3>
              <p className="font-medium text-primary">
                Ramkhamhaeng University
              </p>
              <p className="text-sm text-muted-foreground">2020 - 2024</p>
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-foreground">
                Computer Engineering
              </h3>
              <p className="font-medium text-primary">
                King Mongkut&apos;s Institute of Technology Ladkrabang
              </p>
              <p className="text-sm text-muted-foreground">
                2014 - 2019 (not graduated)
              </p>
            </div>
          </div>
        </motion.section>
      </motion.div>
    </div>
  );
}

'use client';

import { skillsData } from '@/utils/data';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Code2 } from 'lucide-react';
import { calculateDuration } from '@/utils/dateUtils';

export default function ResumeSection() {
  return (
    <section id="resume" className="relative w-full py-24 scroll-mt-20">
      <div className="container mx-auto max-w-5xl px-4 md:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
            Professional{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-amber-600">
              Resume
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            My journey, experience, and technical expertise.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1 }
            }
          }}
          className="space-y-12"
        >
          {/* Work Experience Section */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md dark:bg-black/20"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary">
                <Briefcase size={24} />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Work Experience
              </h3>
            </div>

            <div className="space-y-12 relative">
              {/* Vertical Line */}
              <div className="absolute left-[11px] top-4 h-[calc(100%-24px)] w-[2px] bg-border md:left-[11px]"></div>

              {/* WMA Project - Highlighted */}
              <div className="relative pl-10">
                <div className="absolute left-0 top-1.5 h-6 w-6 rounded-full border-4 border-background bg-primary shadow-sm ring-2 ring-primary/30"></div>

                <div className="rounded-xl border border-primary/20 bg-primary/5 p-6 transition-colors hover:bg-primary/10">
                  <div className="mb-6 flex flex-col justify-between sm:flex-row sm:items-start">
                    <div>
                      <h4 className="text-2xl font-bold text-foreground">
                        Quality Brain
                      </h4>
                      <p className="text-sm font-medium text-muted-foreground mt-1">
                        Full-time • {calculateDuration('2024-09')}
                      </p>
                    </div>
                    <span className="mt-2 sm:mt-0 inline-flex rounded-full bg-primary/20 px-3 py-1 text-xs font-semibold text-primary self-start">
                      Key Achievement
                    </span>
                  </div>

                  {/* Full Stack Developer Role */}
                  <div className="mb-8 relative pl-6 border-l-2 border-primary/30 ml-2">
                    <div className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-primary ring-4 ring-primary/10"></div>
                    <h5 className="text-lg font-bold text-foreground">
                      Full Stack Developer
                    </h5>
                    <div className="flex flex-wrap gap-x-4 text-sm text-muted-foreground mb-3">
                      <span>Dec 2024 - Present • {calculateDuration('2024-12')}</span>
                      <span>•</span>
                      <span>Thailand</span>
                    </div>

                    <ul className="list-disc space-y-3 pl-4 text-muted-foreground text-sm mb-4">
                      <li>
                        <span className="text-foreground font-medium">
                          System Architecture:
                        </span>{' '}
                        Architected a 150K+ LOC microservices platform
                        (Python/Go) managing 100+ IoT devices.
                      </li>
                      <li>
                        <span className="text-foreground font-medium">
                          Real-time Performance:
                        </span>{' '}
                        Implemented MQTT & SSE handling 10,000+ daily messages
                        with sub-second latency.
                      </li>
                      <li>
                        <span className="text-foreground font-medium">
                          Frontend Engineering:
                        </span>{' '}
                        Built a complex React/TypeScript Dashboard with
                        real-time data visualization.
                      </li>
                      <li>
                        <span className="text-foreground font-medium">
                          DevOps:
                        </span>{' '}
                        Orchestrated 5+ production deployments using Docker,
                        MongoDB clusters, and Redis.
                      </li>
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {[
                        'SQLAlchemy',
                        'AWS',
                        'Python',
                        'Go',
                        'Docker',
                        'MQTT',
                        'Redis',
                      ].map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-background/50 px-2 py-1 text-xs font-medium text-primary border border-primary/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Frontend Developer Role */}
                  <div className="relative pl-6 border-l-2 border-primary/30 ml-2">
                    <div className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-muted-foreground ring-4 ring-muted/10"></div>
                    <h5 className="text-lg font-bold text-foreground">
                      Frontend Developer
                    </h5>
                    <div className="flex flex-wrap gap-x-4 text-sm text-muted-foreground mb-3">
                      <span>Sep 2024 - Dec 2024 • {calculateDuration('2024-09', '2024-12')}</span>
                      <span>•</span>
                      <span>Bangkok, Thailand</span>
                    </div>

                    <ul className="list-disc space-y-3 pl-4 text-muted-foreground text-sm mb-4">
                      <li>
                        <span className="text-foreground font-medium">
                          UI Implementation:
                        </span>{' '}
                        Developed responsive and interactive UI components using
                        React and TypeScript, ensuring pixel-perfect
                        implementation of designs.
                      </li>
                      <li>
                        <span className="text-foreground font-medium">
                          API Integration:
                        </span>{' '}
                        Integrated RESTful APIs and AWS services to fetch and
                        display dynamic data, optimizing application state
                        management.
                      </li>
                      <li>
                        <span className="text-foreground font-medium">
                          Performance Optimization:
                        </span>{' '}
                        Improved frontend performance by reducing load times and
                        implementing efficient code-splitting strategies.
                      </li>
                      <li>
                        <span className="text-foreground font-medium">
                          Team Collaboration:
                        </span>{' '}
                        Collaborated closely with backend developers and
                        designers to deliver high-quality features on schedule.
                      </li>
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {[
                        'Amazon Web Services (AWS)',
                        'TypeScript',
                        'React',
                        'TailwindCSS',
                      ].map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md bg-background/50 px-2 py-1 text-xs font-medium text-primary border border-primary/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Other Roles */}
              <div className="relative pl-10">
                <div className="absolute left-[2px] top-1.5 h-5 w-5 rounded-full border-4 border-background bg-muted-foreground/30"></div>
                <h4 className="text-lg font-semibold text-foreground">
                  Delivery Officer
                </h4>
                <div className="mb-2 text-sm text-muted-foreground">
                  DEEJING AGRICULTURE 999 CO., LTD. • 2022 - 2023
                </div>
                <p className="text-muted-foreground">
                  Managed logistics for 100+ farms, optimizing routes to reduce
                  delivery time by 15%.
                </p>
              </div>

              <div className="relative pl-10">
                <div className="absolute left-[2px] top-1.5 h-5 w-5 rounded-full border-4 border-background bg-muted-foreground/30"></div>
                <h4 className="text-lg font-semibold text-foreground">
                  Assistant Military Officer
                </h4>
                <div className="mb-2 text-sm text-muted-foreground">
                  29TH MILITARY DISTRICT • 2019 - 2020
                </div>
                <p className="text-muted-foreground">
                  Planned shift allocations for 300+ personnel and maintained
                  readiness records.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Skills Section */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md dark:bg-black/20"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-blue-500">
                <Code2 size={24} />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Technical Skills
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {skillsData.map((skill) => {
                const Icon = skill.icon;
                return (
                  <div
                    key={skill.id}
                    className="group flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/5 bg-background/40 p-6 transition-all hover:scale-105 hover:bg-background/60 hover:shadow-lg hover:border-primary/20"
                  >
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-background shadow-md ring-1 ring-border transition-transform group-hover:scale-110"
                      style={{ color: skill.color }}
                    >
                      <Icon className="text-2xl" />
                    </div>
                    <span className="text-sm font-semibold text-foreground/80 group-hover:text-primary">
                      {skill.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Education Section */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md dark:bg-black/20"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 text-amber-500">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Education
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/5 bg-background/40 p-6 transition-colors hover:bg-background/60">
                <h4 className="text-lg font-semibold text-foreground">
                  Full-Stack Software Development
                </h4>
                <p className="text-primary font-medium mb-1">
                  TechUp Coding Bootcamp
                </p>
                <p className="text-sm text-muted-foreground">
                  Nov 2023 - Mar 2024
                </p>
              </div>

              <div className="rounded-2xl border border-white/5 bg-background/40 p-6 transition-colors hover:bg-background/60">
                <h4 className="text-lg font-semibold text-foreground">
                  Political Science
                </h4>
                <p className="text-primary font-medium mb-1">
                  Ramkhamhaeng University
                </p>
                <p className="text-sm text-muted-foreground">2020 - 2024</p>
              </div>

              <div className="rounded-2xl border border-white/5 bg-background/40 p-6 transition-colors hover:bg-background/60">
                <h4 className="text-lg font-semibold text-foreground">
                  Computer Engineering
                </h4>
                <p className="text-primary font-medium mb-1">KMITL</p>
                <p className="text-sm text-muted-foreground">
                  2014 - 2019 (Undergraduate)
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

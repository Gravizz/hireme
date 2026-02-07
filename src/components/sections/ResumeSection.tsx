'use client';

import { skillsData, ExperienceData, EducationData } from '@/utils/data';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap, Code2 } from 'lucide-react';
import { calculateDuration } from '@/utils/dateUtils';
import SectionHeader from '@/components/ui/SectionHeader';
import TimelineItem from '@/components/ui/TimelineItem';
import { useState } from 'react';

export default function ResumeSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  return (
    <section id="resume" className="relative w-full py-24 scroll-mt-20">
      <div className="container mx-auto max-w-5xl px-4 md:px-8">
        <SectionHeader
          title="Professional"
          highlight="Resume"
          highlightPosition="after"
          subtitle="My journey, experience, and technical expertise."
          align="center"
        />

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
          className="space-y-16"
        >
          {/* Work Experience Section - Timeline */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20 text-primary">
                <Briefcase size={24} />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Work Experience
              </h3>
            </div>

            <div className="relative space-y-8 pl-2 md:pl-4">
               {/* Timeline Content */}
               <div className="space-y-0">
                  {ExperienceData.map((experience, index) => (
                    <TimelineItem 
                      key={experience.id} 
                      data={experience} 
                      isLast={index === ExperienceData.length - 1} 
                    />
                  ))}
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
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/20 text-blue-500">
                  <Code2 size={24} />
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                  Technical Skills
                </h3>
              </div>
              
              {/* Category Tabs */}
              <div className="flex flex-wrap gap-2">
                {['All', 'Frontend', 'Backend', 'Database', 'DevOps & Tools'].map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-1.5 text-sm font-medium transition-all ${
                      activeCategory === category
                        ? 'bg-primary text-primary-foreground shadow-md'
                        : 'bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <motion.div 
              layout
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
            >
              <AnimatePresence mode='popLayout'>
                {skillsData
                  .filter(skill => activeCategory === 'All' || skill.category === activeCategory)
                  .map((skill) => {
                    const Icon = skill.icon;
                    return (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                        key={skill.id}
                        className="group flex flex-col items-center justify-center gap-4 rounded-2xl border border-white/5 bg-background/40 p-6 transition-all hover:scale-105 hover:bg-background/60 hover:shadow-lg hover:border-primary/20"
                      >
                        <div
                          className="flex h-12 w-12 items-center justify-center rounded-full bg-background shadow-md ring-1 ring-border transition-transform group-hover:scale-110"
                          style={{ color: skill.color }}
                        >
                          <Icon className="text-2xl" />
                        </div>
                        <span className="text-sm font-semibold text-foreground/80 group-hover:text-primary text-center">
                          {skill.name}
                        </span>
                      </motion.div>
                    );
                  })}
              </AnimatePresence>
            </motion.div>
          </motion.div>

          {/* Education Section */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/20 text-amber-500">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                Education
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {EducationData.map((edu) => (
                <div key={edu.id} className="rounded-2xl border border-border/50 bg-card/30 p-6 transition-all hover:bg-card/50 hover:shadow-md hover:-translate-y-1">
                  <h4 className="text-lg font-semibold text-foreground">
                    {edu.degree}
                  </h4>
                  <p className={`font-medium mb-1 ${edu.color}`}>
                    {edu.school}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { ProjectsData } from '@/utils/data';
import { motion, AnimatePresence } from 'framer-motion';
import HeroBackground from '@/components/ui/HeroBackground';
import { Search, Filter, RotateCcw } from 'lucide-react';

export default function ProjectPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');

  // Filter logic
  const filteredProjects = ProjectsData.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.feature.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tools.some((tool) =>
        tool.toLowerCase().includes(searchTerm.toLowerCase()),
      );

    const matchesType = selectedType ? project.type === selectedType : true;

    return matchesSearch && matchesType;
  });

  const handleReset = () => {
    setSearchTerm('');
    setSelectedType('');
  };

  return (
    <div className="relative min-h-screen w-full">
      <HeroBackground />

      <div className="container mx-auto px-4 py-12 md:px-8">
        <div className="mb-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="relative z-10">
            <h1 className="text-4xl font-extrabold tracking-tight text-foreground md:text-5xl">
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-amber-600">
                Featured
              </span>{' '}
              Projects
            </h1>
            <p className="mt-4 max-w-lg text-lg text-muted-foreground">
              A collection of my work, experiments, and industrial solutions.
            </p>
          </div>

          {/* Filters - Glassmorphism */}
          <div className="relative z-10 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 shadow-xl backdrop-blur-md dark:bg-black/20 md:flex-row md:items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-10 w-full rounded-xl border border-white/10 bg-background/50 pl-9 pr-4 text-sm outline-none transition-colors focus:border-primary/50 focus:bg-background/80 md:w-64"
              />
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="h-10 w-full appearance-none rounded-xl border border-white/10 bg-background/50 pl-9 pr-8 text-sm outline-none transition-colors focus:border-primary/50 focus:bg-background/80 md:w-48"
              >
                <option value="">All Types</option>
                <option value="front">Frontend</option>
                <option value="back">Backend</option>
                <option value="full">Full Stack</option>
              </select>
            </div>

            <button
              onClick={handleReset}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 text-sm font-medium transition-all hover:bg-white/10 hover:text-primary md:w-auto"
              title="Reset Filters"
            >
              <RotateCcw size={16} />
              <span className="md:hidden">Reset</span>
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.length > 0 ? (
              filteredProjects.map((project, index) => (
                <motion.div
                  key={`${project.name}-${index}`}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  <ProjectCard {...project} />
                </motion.div>
              ))
            ) : (
              <motion.div
                className="col-span-full py-20 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent/30 text-muted-foreground">
                  <Search size={32} />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  No projects found
                </h3>
                <p className="mt-2 text-muted-foreground">
                  Try adjusting your search criteria
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

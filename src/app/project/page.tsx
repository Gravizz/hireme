'use client';

import { useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { ProjectsData } from '@/utils/data';
import { motion, AnimatePresence } from 'framer-motion';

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
    <div className="container mx-auto min-h-screen px-4 py-8 md:px-8">
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            My Projects
          </h1>
          <p className="mt-2 text-muted-foreground">
            A collection of my work and experiments.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-4 shadow-sm md:flex-row md:items-center">
          <input
            type="text"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:w-64"
          />

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 md:w-40"
          >
            <option value="">All Types</option>
            <option value="front">Frontend</option>
            <option value="back">Backend</option>
            <option value="full">Full Stack</option>
          </select>

          <button
            onClick={handleReset}
            className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Reset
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
              >
                <ProjectCard {...project} />
              </motion.div>
            ))
          ) : (
            <motion.div
              className="col-span-full py-12 text-center text-muted-foreground"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              No projects found matching your criteria.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

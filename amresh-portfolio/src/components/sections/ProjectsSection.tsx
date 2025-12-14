import React from 'react';
import { ProjectCard } from '@/components/ui/ProjectCard';
import type { Project } from '@/types/portfolio.types';

interface ProjectsSectionProps {
    projects: Project[];
    darkMode: boolean;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ projects, darkMode }) => {
    return (
        <section id="projects" className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gray-800/30' : 'bg-white/80'} backdrop-blur-sm transition-colors duration-300`}>
            <div className="max-w-6xl mx-auto">
                <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-12 text-center animate-fade-in-up`}>
                    Projects
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <ProjectCard key={idx} project={project} index={idx} darkMode={darkMode} />
                    ))}
                </div>
            </div>
        </section>
    );
};
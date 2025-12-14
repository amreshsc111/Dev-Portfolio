import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import type { Project } from '@/types/portfolio.types';

interface ProjectCardProps {
    project: Project;
    index: number;
    darkMode: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, darkMode }) => {
    return (
        <div
            className={`${darkMode ? 'bg-gradient-to-br from-gray-800 to-gray-900' : 'bg-gradient-to-br from-slate-50 to-blue-50'} rounded-lg p-6 shadow-md hover-lift animate-fade-in-up stagger-${index + 1}`}
        >
            <h3 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-900'} mb-3`}>
                {project.title}
            </h3>
            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-4`}>
                {project.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, i) => (
                    <span
                        key={i}
                        className={`px-2 py-1 ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-white text-gray-700'} rounded text-xs font-medium transition-all ${darkMode ? 'hover:bg-gray-600' : 'hover:bg-blue-100'}`}
                    >
                        {tech}
                    </span>
                ))}
            </div>
            <div className="flex space-x-4">
                <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center ${darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'} text-sm font-medium transition-all hover:scale-105`}
                >
                    <ExternalLink size={16} className="mr-1" />
                    Live Demo
                </a>
                <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center ${darkMode ? 'text-gray-400 hover:text-gray-300' : 'text-gray-700 hover:text-gray-900'} text-sm font-medium transition-all hover:scale-105`}
                >
                    <Github size={16} className="mr-1" />
                    Code
                </a>
            </div>
        </div>
    );
};
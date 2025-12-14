import React from 'react';
import { ExperienceCard } from '@/components/ui/ExperienceCard';
import type { Experience } from '@/types/portfolio.types';

interface ExperienceSectionProps {
    experience: Experience[];
    darkMode: boolean;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ experience, darkMode }) => {
    return (
        <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-12 text-center animate-fade-in-up`}>
                    Work Experience
                </h2>
                <div className="space-y-8">
                    {experience.map((exp, idx) => (
                        <ExperienceCard key={idx} experience={exp} index={idx} darkMode={darkMode} />
                    ))}
                </div>
            </div>
        </section>
    );
};
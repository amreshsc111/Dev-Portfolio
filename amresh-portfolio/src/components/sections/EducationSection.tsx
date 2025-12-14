import React from 'react';
import { EducationCard } from '@/components/ui/EducationCard';
import type { Education } from '@/types/portfolio.types';

interface EducationSectionProps {
    education: Education[];
    darkMode: boolean;
}

export const EducationSection: React.FC<EducationSectionProps> = ({ education, darkMode }) => {
    return (
        <section id="education" className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gray-800/30' : 'bg-white/80'} backdrop-blur-sm transition-colors duration-300`}>
            <div className="max-w-6xl mx-auto">
                <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-12 text-center animate-fade-in-up`}>
                    Education
                </h2>
                <div className="space-y-8">
                    {education.map((edu, idx) => (
                        <EducationCard key={idx} education={edu} index={idx} darkMode={darkMode} />
                    ))}
                </div>
            </div>
        </section>
    );
};
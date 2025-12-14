import React from 'react';
import { SkillCard } from '@/components/ui/SkillCard';
import type { SkillGroup } from '@/types/portfolio.types';

interface SkillsSectionProps {
    skills: SkillGroup[];
    darkMode: boolean;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills, darkMode }) => {
    return (
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-12 text-center animate-fade-in-up`}>
                    Skills
                </h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {skills.map((skillGroup, idx) => (
                        <SkillCard key={idx} skillGroup={skillGroup} index={idx} darkMode={darkMode} />
                    ))}
                </div>
            </div>
        </section>
    );
};
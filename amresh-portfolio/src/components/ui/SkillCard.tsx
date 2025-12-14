import React from 'react';
import type { SkillGroup } from '@/types/portfolio.types';

interface SkillCardProps {
    skillGroup: SkillGroup;
    index: number;
    darkMode: boolean;
}

export const SkillCard: React.FC<SkillCardProps> = ({ skillGroup, index, darkMode }) => {
    return (
        <div
            className={`${darkMode ? 'bg-gray-800/50' : 'bg-white/90'} backdrop-blur-sm rounded-lg p-6 shadow-md hover:shadow-xl transition-all hover:-translate-y-2 animate-fade-in-up stagger-${index + 1} relative overflow-hidden group`}
        >
            {/* Animated gradient border on hover */}
            <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>

            <div className="relative z-10">
                <h3 className={`text-xl font-semibold ${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-4 group-hover:scale-105 transition-transform`}>
                    {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, i) => (
                        <span
                            key={i}
                            className={`px-3 py-1 ${darkMode ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-50 text-blue-700'} rounded-full text-sm transition-all hover:scale-110 ${darkMode ? 'hover:bg-blue-900/70' : 'hover:bg-blue-100'} hover:-translate-y-1 cursor-default animate-fade-in`}
                            style={{ animationDelay: `${i * 0.05}s` }}
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};
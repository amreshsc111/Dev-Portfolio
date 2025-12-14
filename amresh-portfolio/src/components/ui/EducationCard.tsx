import React from 'react';
import type { Education } from '@/types/portfolio.types';

interface EducationCardProps {
    education: Education;
    index: number;
    darkMode: boolean;
}

export const EducationCard: React.FC<EducationCardProps> = ({ education, index, darkMode }) => {
    return (
        <div
            className={`${darkMode ? 'bg-gray-800/50' : 'bg-white/90'} backdrop-blur-sm rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 animate-fade-in-up stagger-${index + 1} relative overflow-hidden group`}
        >
            {/* Decorative gradient bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-500 via-pink-500 to-rose-500 group-hover:w-2 transition-all"></div>

            {/* Year badge - top right */}
            <div className="absolute top-6 right-6">
                <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-sm font-semibold shadow-md">
                    {education.year}
                </span>
            </div>

            <div className="pr-32">
                {/* Degree and Institution */}
                <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                    {education.degree}
                </h3>
                <p className={`text-lg ${darkMode ? 'text-purple-400' : 'text-purple-600'} font-semibold mb-3`}>
                    {education.institution}
                </p>

                {/* Description */}
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed`}>
                    {education.description}
                </p>
            </div>
        </div>
    );
};
import React from 'react';
import type { Experience } from '@/types/portfolio.types';

interface ExperienceCardProps {
    experience: Experience;
    index: number;
    darkMode: boolean;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ experience, index, darkMode }) => {
    return (
        <div
            className={`${darkMode ? 'bg-gray-800/50' : 'bg-white/90'} backdrop-blur-sm rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all hover:-translate-y-1 animate-fade-in-up stagger-${index + 1} relative overflow-hidden group`}
        >
            {/* Decorative gradient bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 group-hover:w-2 transition-all"></div>

            {/* Year badge - top right */}
            <div className="absolute top-6 right-6">
                <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-sm font-semibold shadow-md">
                    {experience.year}
                </span>
            </div>

            <div className="pr-32">
                {/* Position and Company */}
                <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-2`}>
                    {experience.position}
                </h3>
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                    <p className={`text-lg ${darkMode ? 'text-blue-400' : 'text-blue-600'} font-semibold`}>
                        {experience.company}
                    </p>
                    <span className={darkMode ? 'text-gray-600' : 'text-gray-400'}>•</span>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {experience.location}
                    </p>
                </div>

                {/* Description */}
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-4 leading-relaxed`}>
                    {experience.description}
                </p>

                {/* Achievements */}
                {experience.achievements && experience.achievements.length > 0 && (
                    <div className="mt-4">
                        <h4 className={`text-sm font-semibold ${darkMode ? 'text-gray-200' : 'text-gray-900'} mb-2`}>
                            Key Achievements:
                        </h4>
                        <div className="grid md:grid-cols-2 gap-3">
                            {experience.achievements.map((achievement, i) => (
                                <div key={i} className="flex items-start gap-2">
                                    <div className={`mt-1.5 w-1.5 h-1.5 rounded-full ${darkMode ? 'bg-blue-400' : 'bg-blue-500'} flex-shrink-0`}></div>
                                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                                        {achievement}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

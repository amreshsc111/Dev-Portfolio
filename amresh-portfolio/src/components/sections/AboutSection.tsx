import React from 'react';

interface AboutSectionProps {
    about: string;
    darkMode: boolean;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ about, darkMode }) => {
    return (
        <section id="about" className={`py-20 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gray-800/30' : 'bg-white/80'} backdrop-blur-sm transition-colors duration-300`}>
            <div className="max-w-4xl mx-auto">
                <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-8 text-center animate-fade-in-up`}>
                    About Me
                </h2>
                <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'} leading-relaxed text-center animate-fade-in-up stagger-1`}>
                    {about}
                </p>
            </div>
        </section>
    );
};
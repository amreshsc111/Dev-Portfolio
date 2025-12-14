import React from 'react';
import { Github, Linkedin, Twitter, Download } from 'lucide-react';
import { getInitials } from '@/utils/helpers';
import type { SocialLinks } from '@/types/portfolio.types';

interface HeroSectionProps {
    name: string;
    title: string;
    description: string;
    social: SocialLinks;
    darkMode: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
    name,
    title,
    description,
    social,
    darkMode
}) => {
    return (
        <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto text-center">
                <div className="mb-6">
                    <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg animate-scale-in animate-float">
                        {getInitials(name)}
                    </div>
                </div>
                <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-4 animate-fade-in-up`}>
                    {name}
                </h1>
                <p className={`text-xl sm:text-2xl ${darkMode ? 'text-blue-400' : 'text-blue-600'} mb-4 animate-fade-in-up stagger-1`}>
                    {title}
                </p>
                <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-2xl mx-auto mb-8 animate-fade-in-up stagger-2`}>
                    {description}
                </p>

                {/* Resume Download Button */}
                <div className="mb-8 animate-fade-in-up stagger-3">
                    <a
                        href="/resume.pdf"
                        download="Amresh_Kumar_Chaudhary_Resume.pdf"
                        className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-medium transition-all hover:shadow-lg hover:scale-105 hover:-translate-y-1"
                    >
                        <Download size={20} className="mr-2" />
                        Download Resume
                    </a>
                </div>

                <div className="flex justify-center space-x-4 animate-fade-in-up stagger-4">
                    <a
                        href={social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-full shadow-md hover:shadow-lg transition-all hover:scale-110 hover:-translate-y-1`}
                        aria-label="GitHub"
                    >
                        <Github className={darkMode ? 'text-gray-300' : 'text-gray-700'} size={24} />
                    </a>
                    <a
                        href={social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-full shadow-md hover:shadow-lg transition-all hover:scale-110 hover:-translate-y-1`}
                        aria-label="LinkedIn"
                    >
                        <Linkedin className={darkMode ? 'text-gray-300' : 'text-gray-700'} size={24} />
                    </a>
                    <a
                        href={social.twitter}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 ${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-full shadow-md hover:shadow-lg transition-all hover:scale-110 hover:-translate-y-1`}
                        aria-label="Twitter"
                    >
                        <Twitter className={darkMode ? 'text-gray-300' : 'text-gray-700'} size={24} />
                    </a>
                </div>
            </div>
        </section>
    );
};
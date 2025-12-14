import React from 'react';

interface FooterProps {
    name: string;
    darkMode: boolean;
}

export const Footer: React.FC<FooterProps> = ({ name, darkMode }) => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className={`${darkMode ? 'bg-gray-900/90' : 'bg-white/80'} backdrop-blur-sm py-8 px-4 sm:px-6 lg:px-8 border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'} transition-colors duration-300`}>
            <div className="max-w-6xl mx-auto text-center">
                <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'} animate-fade-in`}>
                    © {currentYear} {name}
                </p>
            </div>
        </footer>
    );
};
import React, { useState } from 'react';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { scrollToSection } from '@/utils/helpers';
import type { Section } from '@/types/portfolio.types';

interface NavbarProps {
    name: string;
    activeSection: string;
    darkMode: boolean;
    toggleDarkMode: () => void;
}

const sections: Section[] = ['about', 'experience', 'skills', 'projects', 'education', 'contact'];

export const Navbar: React.FC<NavbarProps> = ({ name, activeSection, darkMode, toggleDarkMode }) => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleNavClick = (section: Section) => {
        scrollToSection(section);
        setMobileMenuOpen(false);
    };

    return (
        <nav className={`fixed top-0 left-0 right-0 ${darkMode ? 'bg-gray-900/90' : 'bg-white/80'} backdrop-blur-md shadow-sm z-50 animate-slide-in-left transition-colors duration-300`}>
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    <h1 className="text-xl font-bold gradient-text">
                        {name}
                    </h1>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {sections.map((item) => (
                            <button
                                key={item}
                                onClick={() => handleNavClick(item)}
                                className={`${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} transition-all capitalize relative ${activeSection === item ? (darkMode ? 'text-blue-400' : 'text-blue-600') : ''
                                    }`}
                            >
                                {item}
                                {activeSection === item && (
                                    <span className={`absolute -bottom-1 left-0 w-full h-0.5 ${darkMode ? 'bg-blue-400' : 'bg-blue-600'} animate-scale-in`} />
                                )}
                            </button>
                        ))}

                        {/* Dark Mode Toggle */}
                        <button
                            onClick={toggleDarkMode}
                            className={`p-2 rounded-full ${darkMode ? 'bg-gray-800 text-yellow-400' : 'bg-gray-100 text-gray-700'} hover:scale-110 transition-all`}
                            aria-label="Toggle dark mode"
                        >
                            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                    </div>

                    {/* Mobile Navigation */}
                    <div className="flex items-center gap-3 md:hidden">
                        {/* Dark Mode Toggle - Mobile */}
                        <button
                            onClick={toggleDarkMode}
                            className={`p-2 rounded-full ${darkMode ? 'bg-gray-800 text-yellow-400' : 'bg-gray-100 text-gray-700'} hover:scale-110 transition-all`}
                            aria-label="Toggle dark mode"
                        >
                            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                        </button>

                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} transition-transform hover:scale-110`}
                            aria-label="Toggle menu"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden pb-4 animate-fade-in">
                        {sections.map((item) => (
                            <button
                                key={item}
                                onClick={() => handleNavClick(item)}
                                className={`block w-full text-left py-2 ${darkMode ? 'text-gray-300 hover:text-blue-400' : 'text-gray-700 hover:text-blue-600'} capitalize transition-colors`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
};
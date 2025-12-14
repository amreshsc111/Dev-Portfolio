import React from 'react';
import { Mail } from 'lucide-react';

interface ContactSectionProps {
    email: string;
    darkMode: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ email, darkMode }) => {
    return (
        <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'} mb-8 animate-fade-in-up`}>
                    Get In Touch
                </h2>
                <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-8 animate-fade-in-up stagger-1`}>
                    I'm always open to new opportunities and collaborations. Feel free to reach out!
                </p>
                <a
                    href={`mailto:${email}`}
                    className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-medium transition-all hover:shadow-lg hover:scale-105 hover:-translate-y-1 animate-fade-in-up stagger-2"
                >
                    <Mail size={20} className="mr-2" />
                    Send Email
                </a>
            </div>
        </section>
    );
};
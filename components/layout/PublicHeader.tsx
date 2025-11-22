import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const PublicHeader: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/home' },
        { name: 'About Us', path: '/about' },
        { name: 'Admissions', path: '/admission' },
        { name: 'Result Checker', path: '/result-checker' },
        { name: 'Contact Us', path: '/contact' },
    ];

    return (
        <header className="bg-white/80 backdrop-blur-md shadow-md sticky top-0 z-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex-shrink-0">
                        <Link to="/home" className="text-2xl font-bold text-primary">
                            <i className="fas fa-university mr-2"></i>Jadan Academy
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navLinks.map(link => (
                                <Link key={link.name} to={link.path} className="text-gray-700 hover:text-primary px-3 py-2 rounded-md text-sm font-medium">
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                    <div className="hidden md:block">
                         <Link to="/login">
                            <button className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-secondary transition duration-300">
                                Portal Login <i className="fas fa-sign-in-alt ml-1"></i>
                            </button>
                        </Link>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="bg-primary inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-secondary focus:outline-none">
                            <i className={isMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map(link => (
                            <Link key={link.name} to={link.path} className="text-gray-700 hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                                {link.name}
                            </Link>
                        ))}
                         <Link to="/login" className="text-white bg-primary block px-3 py-2 rounded-md text-base font-medium text-center">
                            Portal Login
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
};

export default PublicHeader;
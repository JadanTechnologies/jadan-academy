import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-neutral text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-lg font-bold mb-4"><i className="fas fa-university mr-2"></i>Jadan Academy</h3>
                        <p className="text-gray-400">Committed to excellence in education and character development.</p>
                        <div className="flex space-x-4 mt-4">
                            <a href="#" className="text-gray-400 hover:text-white"><i className="fab fa-facebook-f"></i></a>
                            <a href="#" className="text-gray-400 hover:text-white"><i className="fab fa-twitter"></i></a>
                            <a href="#" className="text-gray-400 hover:text-white"><i className="fab fa-instagram"></i></a>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/about" className="text-gray-400 hover:text-white">About Us</Link></li>
                            <li><Link to="/admission" className="text-gray-400 hover:text-white">Admissions</Link></li>
                            <li><Link to="/result-checker" className="text-gray-400 hover:text-white">Check Result</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-4">Portals</h3>
                        <ul className="space-y-2">
                            <li><Link to="/login" className="text-gray-400 hover:text-white">Student Portal</Link></li>
                            <li><Link to="/login" className="text-gray-400 hover:text-white">Parent Portal</Link></li>
                            <li><Link to="/login" className="text-gray-400 hover:text-white">Teacher Portal</Link></li>
                            <li><Link to="/login" className="text-gray-400 hover:text-white">Admin Portal</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-4">Contact Us</h3>
                        <p className="text-gray-400"><i className="fas fa-map-marker-alt mr-2"></i>123 Education Lane, Knowledge City</p>
                        <p className="text-gray-400"><i className="fas fa-phone-alt mr-2"></i>+1 234 567 890</p>
                        <p className="text-gray-400"><i className="fas fa-envelope mr-2"></i>info@jadan.edu</p>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-700 text-center text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Jadan Academy. All Rights Reserved.</p>
                    <p className="text-xs mt-2">Developed by Jadan Technologies</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
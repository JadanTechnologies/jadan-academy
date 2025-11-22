import React from 'react';
import PublicHeader from '../../components/layout/PublicHeader';
import Footer from '../../components/layout/Footer';
import Card from '../../components/ui/Card';

const AboutPage: React.FC = () => {
    return (
        <div className="bg-base-200">
            <PublicHeader />
            <div className="container mx-auto px-4 py-16">
                <h1 className="text-4xl font-bold text-center text-neutral mb-12">About Jadan Academy</h1>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <Card>
                        <h2 className="text-2xl font-semibold text-primary mb-4">Our Mission</h2>
                        <p className="text-gray-700">
                            To provide a stimulating learning environment with a technological orientation, which maximizes individual potential and ensures students of all ability levels are well equipped to meet the challenges of education, work, and life.
                        </p>
                    </Card>
                    <Card>
                        <h2 className="text-2xl font-semibold text-secondary mb-4">Our Vision</h2>
                        <p className="text-gray-700">
                            To be a leading educational institution renowned for its academic excellence, holistic development, and the cultivation of future leaders who are innovative, ethical, and socially responsible global citizens.
                        </p>
                    </Card>
                </div>

                <div className="mt-16">
                    <img src="https://picsum.photos/seed/school-building/1200/400" alt="School Campus" className="rounded-lg shadow-lg w-full object-cover h-64 md:h-96" />
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default AboutPage;
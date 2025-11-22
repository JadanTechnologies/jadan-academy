import React from 'react';
import { Link } from 'react-router-dom';
import AnnouncementTicker from '../../components/common/AnnouncementTicker';
import PublicHeader from '../../components/layout/PublicHeader';
import Footer from '../../components/layout/Footer';
import Card from '../../components/ui/Card';
import { ANNOUNCEMENTS, TESTIMONIALS } from '../../constants';

const HomePage: React.FC = () => {
    const stats = [
        { icon: 'fas fa-user-graduate', value: '1,200+', label: 'Students Enrolled' },
        { icon: 'fas fa-chalkboard-teacher', value: '75+', label: 'Qualified Teachers' },
        { icon: 'fas fa-award', value: '20+', label: 'Years of Excellence' },
        { icon: 'fas fa-book-open', value: '50+', label: 'Modern Courses' },
    ];

    return (
        <div className="bg-base-100">
            <style>{`
                .swoop-in { animation: swoop-in 0.8s ease-out forwards; opacity: 0; }
                @keyframes swoop-in {
                    0% { opacity: 0; transform: translateY(30px) scale(0.95); }
                    100% { opacity: 1; transform: translateY(0) scale(1); }
                }
                .swoop-in-delay-1 { animation-delay: 0.2s; }
                .swoop-in-delay-2 { animation-delay: 0.4s; }
                .swoop-in-delay-3 { animation-delay: 0.6s; }
            `}</style>
            <PublicHeader />
            <AnnouncementTicker />

            {/* Hero Section */}
            <section className="relative text-white h-[600px] md:h-[700px] overflow-hidden flex items-center justify-center">
                <iframe 
                    src='https://my.spline.design/abstractwaves-536cff13f01c238b815e5a6001228c2c/' 
                    frameBorder='0' 
                    width='100%' 
                    height='100%'
                    className="absolute top-0 left-0 w-full h-full"
                ></iframe>

                <div className="absolute inset-0 bg-neutral/70"></div>
                <div className="relative container mx-auto px-4 text-center z-10">
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-4 swoop-in">Excellence in Education</h1>
                    <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto swoop-in swoop-in-delay-1">Jadan Academy is dedicated to nurturing young minds and building the leaders of tomorrow.</p>
                    <div className="space-x-4 swoop-in swoop-in-delay-2">
                        <Link to="/admission" className="bg-primary hover:bg-secondary text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105">Apply Now</Link>
                        <Link to="/about" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105 hover:bg-white/10">Learn More</Link>
                    </div>
                </div>
            </section>
            
            {/* Stats Section */}
            <section className="bg-base-200 py-16">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                             <div key={index} className="text-center swoop-in" style={{animationDelay: `${index * 0.1}s`}}>
                                <i className={`${stat.icon} text-4xl text-primary mb-3`}></i>
                                <p className="text-3xl font-bold text-neutral">{stat.value}</p>
                                <p className="text-gray-600">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Welcome from Principal */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                     <div className="grid md:grid-cols-12 gap-12 items-center">
                        <div className="md:col-span-4">
                            <img src="https://picsum.photos/seed/principal/400/500" alt="Principal" className="rounded-xl shadow-2xl w-full" />
                        </div>
                        <div className="md:col-span-8">
                            <h2 className="text-3xl font-bold text-neutral mb-4">A Welcome from Our Principal</h2>
                            <p className="text-gray-600 mb-4">
                                "Welcome to Jadan Academy! We believe in fostering an environment where every student can thrive academically, socially, and personally. Our dedicated faculty and staff are committed to providing a world-class education that inspires creativity, critical thinking, and a lifelong love for learning. We invite you to join our vibrant community and embark on an exciting educational journey with us."
                            </p>
                            <p className="font-bold text-primary">Dr. Evelyn Reed</p>
                            <p className="text-sm text-gray-500">Principal, Jadan Academy</p>
                        </div>
                     </div>
                </div>
            </section>

            {/* Why Choose Jadan */}
            <section className="py-20 bg-base-200">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-neutral mb-12">Why Choose Jadan Academy?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <Card className="text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                            <i className="fas fa-microscope text-5xl text-primary mb-4"></i>
                            <h3 className="text-xl font-semibold mb-2">Modern Curriculum</h3>
                            <p className="text-gray-600">Our curriculum is designed to meet global standards and prepare students for the future.</p>
                        </Card>
                        <Card className="text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                            <i className="fas fa-users text-5xl text-secondary mb-4"></i>
                            <h3 className="text-xl font-semibold mb-2">Expert Faculty</h3>
                            <p className="text-gray-600">Highly qualified and dedicated teachers who are passionate about education.</p>
                        </Card>
                        <Card className="text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                            <i className="fas fa-shield-alt text-5xl text-accent mb-4"></i>
                            <h3 className="text-xl font-semibold mb-2">Safe Environment</h3>
                            <p className="text-gray-600">We provide a secure and supportive environment for all our students.</p>
                        </Card>
                    </div>
                </div>
            </section>
            
            {/* Testimonials Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-neutral mb-12">What Our Community Says</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {TESTIMONIALS.map((testimonial, index) => (
                            <Card key={index} className="flex flex-col">
                                <i className="fas fa-quote-left text-3xl text-primary/20 mb-4"></i>
                                <p className="text-gray-600 italic mb-4 flex-grow">"{testimonial.quote}"</p>
                                <div className="flex items-center mt-auto">
                                    <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                                    <div>
                                        <p className="font-bold text-neutral">{testimonial.name}</p>
                                        <p className="text-sm text-gray-500">{testimonial.relation}</p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Latest News & Events */}
            <section className="py-20 bg-base-200">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-center text-neutral mb-12">Latest News & Events</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {ANNOUNCEMENTS.map((news, index) => (
                            <Card key={index} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
                                <div className="flex-grow">
                                    <p className="text-sm text-gray-500 mb-2"><i className="fas fa-calendar-alt mr-2"></i>{news.date}</p>
                                    <h3 className="text-lg font-bold text-primary mb-2">{news.title}</h3>
                                    <p className="text-gray-600 text-sm">{news.snippet}</p>
                                </div>
                                <a href="#" className="text-secondary font-semibold mt-4 inline-block hover:underline">Read More <i className="fas fa-arrow-right ml-1"></i></a>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default HomePage;
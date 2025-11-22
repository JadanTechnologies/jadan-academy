
import React from 'react';
import PublicHeader from '../../components/layout/PublicHeader';
import Footer from '../../components/layout/Footer';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const ContactPage: React.FC = () => {
    return (
        <div className="bg-base-200">
            <PublicHeader />
            <div className="container mx-auto px-4 py-16">
                <h1 className="text-4xl font-bold text-center text-neutral mb-12">Get In Touch</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <Card>
                        <h2 className="text-2xl font-semibold text-primary mb-6">Send us a message</h2>
                        <form className="space-y-4">
                            <Input label="Full Name" id="name" placeholder="John Doe" />
                            <Input label="Email Address" id="email" type="email" placeholder="you@example.com" />
                            <Input label="Subject" id="subject" placeholder="Inquiry about admissions" />
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                                <textarea id="message" rows={4} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-primary focus:border-primary" placeholder="Your message..."></textarea>
                            </div>
                            <Button type="submit" className="w-full">Send Message</Button>
                        </form>
                    </Card>
                    <div className="space-y-6">
                       <Card>
                         <h3 className="text-xl font-semibold text-secondary mb-4">Contact Information</h3>
                         <p className="text-gray-700 flex items-center mb-2"><i className="fas fa-map-marker-alt mr-3 text-primary"></i>123 Education Lane, Knowledge City</p>
                         <p className="text-gray-700 flex items-center mb-2"><i className="fas fa-phone-alt mr-3 text-primary"></i>+1 234 567 890</p>
                         <p className="text-gray-700 flex items-center"><i className="fas fa-envelope mr-3 text-primary"></i>info@zenith.edu</p>
                       </Card>
                       <Card>
                        <h3 className="text-xl font-semibold text-secondary mb-4">Our Location</h3>
                        <div className="h-64 bg-gray-300 rounded-lg">
                            {/* In a real app, embed a map here */}
                            <img src="https://picsum.photos/seed/map/600/400" alt="Map" className="w-full h-full object-cover rounded-lg"/>
                        </div>
                       </Card>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
};

export default ContactPage;

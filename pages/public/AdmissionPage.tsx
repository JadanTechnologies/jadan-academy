import React from 'react';
import PublicHeader from '../../components/layout/PublicHeader';
import Footer from '../../components/layout/Footer';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';

const AdmissionPage: React.FC = () => {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Application submitted successfully! Your application number is ZNTH-APP-2024-0123. Please save it to check your status.');
    };

    return (
        <div className="bg-base-200">
            <PublicHeader />
            <div className="container mx-auto px-4 py-16">
                <h1 className="text-4xl font-bold text-center text-neutral mb-4">Admission Application</h1>
                <p className="text-center text-gray-600 mb-12">Fill the form below to begin your journey with Jadan Academy.</p>
                <Card className="max-w-4xl mx-auto">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input label="First Name" id="firstName" required />
                            <Input label="Last Name" id="lastName" required />
                            <Input label="Date of Birth" id="dob" type="date" required />
                            <Select label="Gender" id="gender" options={[{value: 'Male', label: 'Male'}, {value: 'Female', label: 'Female'}]} required />
                            <Select label="Applying for Class" id="class" options={[{value: 'JSS 1', label: 'JSS 1'}]} required />
                        </div>
                        <hr/>
                         <h2 className="text-xl font-semibold text-primary">Parent/Guardian Information</h2>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                             <Input label="Parent/Guardian Full Name" id="parentName" required />
                             <Input label="Email Address" id="parentEmail" type="email" required />
                             <Input label="Phone Number" id="parentPhone" type="tel" required />
                             <Input label="Home Address" id="address" required />
                         </div>
                         <hr/>
                         <div>
                            <label htmlFor="photo" className="block text-sm font-medium text-gray-700 mb-1">Passport Photograph</label>
                            <input type="file" id="photo" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20" required />
                            <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 2MB.</p>
                         </div>
                         <Button type="submit" className="w-full">Submit Application</Button>
                    </form>
                </Card>
            </div>
            <Footer />
        </div>
    );
};

export default AdmissionPage;
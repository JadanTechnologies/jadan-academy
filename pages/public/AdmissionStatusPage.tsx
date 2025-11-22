
import React, { useState } from 'react';
import PublicHeader from '../../components/layout/PublicHeader';
import Footer from '../../components/layout/Footer';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const AdmissionStatusPage: React.FC = () => {
    const [appNumber, setAppNumber] = useState('');
    const [status, setStatus] = useState('');
    const [error, setError] = useState('');

    const checkStatus = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setStatus('');
        if (appNumber === 'ZNTH-APP-2024-0123') {
            setStatus('Congratulations! Your admission has been approved. Please check your email for the next steps.');
        } else if (appNumber) {
            setError('Invalid application number. Please check and try again.');
        }
    };

    return (
        <div className="bg-base-200 min-h-screen flex flex-col">
            <PublicHeader />
            <main className="flex-grow container mx-auto px-4 py-16 flex items-center justify-center">
                <Card className="w-full max-w-md">
                    <h1 className="text-2xl font-bold text-center text-neutral mb-6">Check Admission Status</h1>
                    <form onSubmit={checkStatus} className="space-y-4">
                        <Input 
                            label="Application Number" 
                            id="appNumber" 
                            placeholder="e.g., ZNTH-APP-2024-0123"
                            value={appNumber}
                            onChange={(e) => setAppNumber(e.target.value)}
                        />
                        <Button type="submit" className="w-full">Check Status</Button>
                    </form>
                    {status && (
                        <div className="mt-6 p-4 rounded-md bg-green-100 text-green-800 text-center">
                            <i className="fas fa-check-circle mr-2"></i>{status}
                        </div>
                    )}
                    {error && (
                        <div className="mt-6 p-4 rounded-md bg-red-100 text-red-800 text-center">
                           <i className="fas fa-exclamation-triangle mr-2"></i>{error}
                        </div>
                    )}
                </Card>
            </main>
            <Footer />
        </div>
    );
};

export default AdmissionStatusPage;

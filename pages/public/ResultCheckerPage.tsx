
import React, { useState } from 'react';
import PublicHeader from '../../components/layout/PublicHeader';
import Footer from '../../components/layout/Footer';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import ResultCard from '../../components/common/ResultCard';
import { MOCK_RESULTS, MOCK_STUDENTS, SESSIONS, TERMS } from '../../constants';

const ResultCheckerPage: React.FC = () => {
    const [admissionNumber, setAdmissionNumber] = useState('');
    const [session, setSession] = useState(SESSIONS[1]);
    const [term, setTerm] = useState(TERMS[0]);
    const [resultData, setResultData] = useState<any>(null);
    const [error, setError] = useState('');

    const handleCheckResult = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setResultData(null);
        
        const student = MOCK_STUDENTS.find(s => s.admissionNumber === admissionNumber);
        if (student && student.id === 'student01') {
            const sessionResult = MOCK_RESULTS.find(r => r.session === session && r.studentId === student.id);
            const termResult = sessionResult?.terms.find(t => t.term === term);
            if (termResult) {
                setResultData({ student, sessionResult, termResult });
            } else {
                setError('Result for the selected term/session not found.');
            }
        } else {
            setError('Invalid Admission Number. Please try ZNTH/001.');
        }
    };

    return (
        <div className="bg-base-200 min-h-screen flex flex-col">
            <PublicHeader />
            <main className="flex-grow container mx-auto px-4 py-16">
                {!resultData ? (
                    <Card className="w-full max-w-md mx-auto">
                        <h1 className="text-2xl font-bold text-center text-neutral mb-6">Student Result Checker</h1>
                        <form onSubmit={handleCheckResult} className="space-y-4">
                            <Input 
                                label="Admission Number" 
                                id="admissionNumber" 
                                value={admissionNumber}
                                onChange={(e) => setAdmissionNumber(e.target.value)}
                                placeholder="e.g., ZNTH/001"
                            />
                            <Select 
                                label="Session" 
                                id="session"
                                value={session}
                                onChange={(e) => setSession(e.target.value)}
                                options={SESSIONS.map(s => ({ value: s, label: s }))} 
                            />
                             <Select 
                                label="Term" 
                                id="term"
                                value={term}
                                onChange={(e) => setTerm(e.target.value)}
                                options={TERMS.map(t => ({ value: t, label: t }))} 
                            />
                            <Button type="submit" className="w-full">Check Result</Button>
                        </form>
                        {error && <p className="mt-4 text-center text-red-600">{error}</p>}
                    </Card>
                ) : (
                    <div>
                         <Button onClick={() => setResultData(null)} className="mb-4">
                           <i className="fas fa-arrow-left mr-2"></i> Back to Checker
                         </Button>
                        <ResultCard 
                            student={resultData.student} 
                            sessionResult={resultData.sessionResult} 
                            termResult={resultData.termResult} 
                        />
                    </div>
                )}
            </main>
            <Footer />
        </div>
    );
};

export default ResultCheckerPage;

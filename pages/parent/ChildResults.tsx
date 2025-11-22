import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Select from '../../components/ui/Select';
import Button from '../../components/ui/Button';
import { SESSIONS, TERMS, MOCK_RESULTS, MOCK_STUDENTS } from '../../constants';
import ResultCard from '../../components/common/ResultCard';
import { SessionResult, TermResult } from '../../types';
import { getAIGradePrediction } from '../../services/geminiService';

const ChildResults: React.FC = () => {
    const [selectedSession, setSelectedSession] = useState(SESSIONS[1]);
    const [selectedTerm, setSelectedTerm] = useState<TermResult['term']>(TERMS[0]);
    const [prediction, setPrediction] = useState<string | null>(null);
    const [isPredictionLoading, setIsPredictionLoading] = useState(false);

    // Mock data for the parent's child
    const student = MOCK_STUDENTS[0];
    const sessionResult = MOCK_RESULTS.find(r => r.session === selectedSession && r.studentId === student.id) as SessionResult;
    const termResult = sessionResult?.terms.find(t => t.term === selectedTerm);

    const handleGetPrediction = async () => {
        if (!sessionResult) return;
        setIsPredictionLoading(true);
        setPrediction(null);
        try {
            const history = sessionResult.terms.flatMap(term => term.results);
            const result = await getAIGradePrediction(history);
            setPrediction(result);
        } catch (error) {
            console.error("AI Prediction Error:", error);
            setPrediction("An error occurred while generating the prediction.");
        } finally {
            setIsPredictionLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            <Card>
                <h1 className="text-2xl font-bold text-neutral mb-4">Viewing Results for {student.name}</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select 
                        label="Select Session"
                        value={selectedSession}
                        onChange={(e) => {
                            setSelectedSession(e.target.value);
                            setPrediction(null);
                        }}
                        options={SESSIONS.map(s => ({ value: s, label: s }))} 
                    />
                     <Select 
                        label="Select Term"
                        value={selectedTerm}
                        onChange={(e) => {
                            setSelectedTerm(e.target.value as TermResult['term']);
                            setPrediction(null);
                        }}
                        options={TERMS.map(t => ({ value: t, label: t }))} 
                    />
                </div>
            </Card>

            {termResult ? (
                <>
                    <ResultCard student={student} sessionResult={sessionResult} termResult={termResult} />
                    <Card>
                        <div className="flex flex-col items-center text-center">
                            <h2 className="text-xl font-bold text-neutral mb-4">AI Performance Insights</h2>
                            <p className="text-gray-600 mb-4 max-w-2xl">
                                Get an AI-powered analysis of your child's performance trends and a prediction for their next term's results based on historical data.
                            </p>
                            {!prediction && (
                                <Button onClick={handleGetPrediction} disabled={isPredictionLoading} variant="secondary">
                                    {isPredictionLoading ? (
                                        <>
                                            <i className="fas fa-spinner fa-spin mr-2"></i> Generating...
                                        </>
                                    ) : (
                                        <>
                                            <i className="fas fa-robot mr-2"></i> Get AI Grade Prediction
                                        </>
                                    )}
                                </Button>
                            )}
                            {prediction && (
                                <div className="mt-4 p-4 bg-primary/10 rounded-lg w-full">
                                    <p className="text-gray-800">{prediction}</p>
                                    <button onClick={() => setPrediction(null)} className="text-sm text-primary hover:underline mt-4">
                                        Clear Prediction
                                    </button>
                                </div>
                            )}
                        </div>
                    </Card>
                </>
            ) : (
                <Card className="text-center">
                    <p className="text-gray-600">No result found for the selected session and term.</p>
                </Card>
            )}
        </div>
    );
};

export default ChildResults;
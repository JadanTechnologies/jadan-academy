
import React from 'react';
import Card from '../../components/ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { MOCK_STUDENTS, MOCK_RESULTS } from '../../constants';
import { Link } from 'react-router-dom';

const StudentDashboard: React.FC = () => {
    const { user } = useAuth();
    // Assuming student logs in with ID that matches one in our mock data.
    const studentInfo = MOCK_STUDENTS[0];
    const lastResult = MOCK_RESULTS[0].terms[MOCK_RESULTS[0].terms.length - 1];

    return (
        <div className="space-y-6">
            <Card className="bg-gradient-to-r from-primary to-secondary text-white">
                <div className="flex items-center">
                    <img src={studentInfo.photoUrl} alt={studentInfo.name} className="w-20 h-20 rounded-full border-4 border-white object-cover" />
                    <div className="ml-6">
                        <h1 className="text-3xl font-bold">Hello, {studentInfo.name}!</h1>
                        <p className="opacity-90">Class: {studentInfo.class} | Admission No: {studentInfo.admissionNumber}</p>
                    </div>
                </div>
            </Card>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                    <h3 className="text-xl font-semibold text-neutral mb-4">Last Term's Performance</h3>
                     <div className="space-y-2 text-gray-700">
                        <p><strong>Overall Average:</strong> <span className="font-bold text-primary">{lastResult.overallAverage}%</span></p>
                        <p><strong>Position:</strong> <span className="font-bold text-primary">{lastResult.position}</span></p>
                        <p><strong>Teacher's Comment:</strong> "{lastResult.teacherComment}"</p>
                    </div>
                     <Link to="/results">
                        <button className="mt-4 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-secondary transition duration-300">
                           View Full Results
                        </button>
                    </Link>
                </Card>
                <Card>
                    <h3 className="text-xl font-semibold text-neutral mb-4">School Announcements</h3>
                    <ul className="space-y-3 list-disc list-inside text-gray-700">
                        <li>Mid-term break starts on October 26th.</li>
                        <li>Inter-house sports is next month.</li>
                        <li>Submit science fair projects by Nov 15th.</li>
                    </ul>
                </Card>
            </div>
        </div>
    );
};

export default StudentDashboard;

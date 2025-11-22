
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { MOCK_RESULTS } from '../../constants';
import Card from '../ui/Card';

const StudentPerformanceChart: React.FC = () => {
    // Using mock data for student Alice Johnson
    const studentResults = MOCK_RESULTS.find(r => r.studentId === 'student01');

    const data = studentResults?.terms.map(term => ({
        name: term.term,
        'Average Score': term.overallAverage,
    })) || [];

    return (
        <Card>
            <h3 className="text-lg font-semibold mb-4">Student Performance Trend (Average)</h3>
             <ResponsiveContainer width="100%" height={300}>
                <LineChart
                    data={data}
                    margin={{
                        top: 5, right: 30, left: 20, bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="Average Score" stroke="#4f46e5" activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
        </Card>
    );
};

export default StudentPerformanceChart;


import React from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import { MOCK_STUDENTS, SUBJECTS, TERMS } from '../../constants';

const EnterResults: React.FC = () => {
    const studentsInClass = MOCK_STUDENTS.filter(s => s.class === 'JSS 1');

    return (
        <Card>
            <h1 className="text-2xl font-bold text-neutral mb-6">Enter Student Results</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Select label="Term" options={TERMS.map(t => ({ value: t, label: t }))} />
                <Select label="Subject" options={SUBJECTS.map(s => ({ value: s, label: s }))} />
                <div className="flex items-end">
                    <Button className="w-full">Load Sheet</Button>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Student Name</th>
                            <th scope="col" className="px-6 py-3">CA1 (20)</th>
                            <th scope="col" className="px-6 py-3">CA2 (20)</th>
                            <th scope="col" className="px-6 py-3">Exam (60)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {studentsInClass.map(student => (
                            <tr key={student.id} className="bg-white border-b">
                                <td className="px-6 py-4 font-medium">{student.name}</td>
                                <td className="px-6 py-4"><input type="number" className="w-20 p-1 border rounded" max="20" /></td>
                                <td className="px-6 py-4"><input type="number" className="w-20 p-1 border rounded" max="20" /></td>
                                <td className="px-6 py-4"><input type="number" className="w-20 p-1 border rounded" max="60" /></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="mt-6 flex justify-end">
                <Button variant="accent">Save Results</Button>
            </div>
        </Card>
    );
};

export default EnterResults;

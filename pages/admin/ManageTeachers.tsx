
import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { MOCK_TEACHERS } from '../../constants';
import { Teacher } from '../../types';

const ManageTeachers: React.FC = () => {
    const [teachers, setTeachers] = useState<Teacher[]>(MOCK_TEACHERS);

    return (
        <Card>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-neutral">Manage Teachers</h1>
                <Button><i className="fas fa-plus mr-2"></i>Add Teacher</Button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Name</th>
                            <th scope="col" className="px-6 py-3">Email</th>
                            <th scope="col" className="px-6 py-3">Subject</th>
                            <th scope="col" className="px-6 py-3">Class Assigned</th>
                            <th scope="col" className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {teachers.map(teacher => (
                            <tr key={teacher.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{teacher.name}</td>
                                <td className="px-6 py-4">{teacher.email}</td>
                                <td className="px-6 py-4">{teacher.subject}</td>
                                <td className="px-6 py-4">{teacher.classAssigned}</td>
                                <td className="px-6 py-4">
                                    <div className="flex space-x-2">
                                        <button className="text-primary hover:text-secondary"><i className="fas fa-eye"></i></button>
                                        <button className="text-yellow-500 hover:text-yellow-600"><i className="fas fa-edit"></i></button>
                                        <button className="text-red-500 hover:text-red-600"><i className="fas fa-trash"></i></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </Card>
    );
};

export default ManageTeachers;

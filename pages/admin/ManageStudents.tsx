
import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { MOCK_STUDENTS } from '../../constants';
import { Student } from '../../types';

const ManageStudents: React.FC = () => {
    const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.admissionNumber.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <Card>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-neutral">Manage Students</h1>
                <Button><i className="fas fa-plus mr-2"></i>Add Student</Button>
            </div>
            <div className="mb-4">
                 <input
                    type="text"
                    placeholder="Search by name or admission no..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                />
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Photo</th>
                            <th scope="col" className="px-6 py-3">Adm No.</th>
                            <th scope="col" className="px-6 py-3">Name</th>
                            <th scope="col" className="px-6 py-3">Class</th>
                            <th scope="col" className="px-6 py-3">Gender</th>
                            <th scope="col" className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.map(student => (
                            <tr key={student.id} className="bg-white border-b hover:bg-gray-50">
                                <td className="px-6 py-4">
                                    <img src={student.photoUrl} alt={student.name} className="w-10 h-10 rounded-full object-cover" />
                                </td>
                                <td className="px-6 py-4 font-medium text-gray-900">{student.admissionNumber}</td>
                                <td className="px-6 py-4">{student.name}</td>
                                <td className="px-6 py-4">{student.class}</td>
                                <td className="px-6 py-4">{student.gender}</td>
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

export default ManageStudents;

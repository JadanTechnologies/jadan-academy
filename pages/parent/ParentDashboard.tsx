
import React from 'react';
import Card from '../../components/ui/Card';
import { MOCK_STUDENTS } from '../../constants';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

const ParentDashboard: React.FC = () => {
    // Mock: parent 'parent01' has one child 'student01'
    const children = MOCK_STUDENTS.filter(s => s.parentId === 'parent01');

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-neutral">Parent Dashboard</h1>
            <Card>
                <h2 className="text-xl font-semibold mb-4">My Children</h2>
                <div className="space-y-4">
                    {children.map(child => (
                        <div key={child.id} className="flex items-center p-4 border rounded-lg">
                            <img src={child.photoUrl} alt={child.name} className="w-16 h-16 rounded-full object-cover mr-4" />
                            <div>
                                <h3 className="font-bold text-lg">{child.name}</h3>
                                <p className="text-gray-600">Class: {child.class}</p>
                            </div>
                            <div className="ml-auto">
                                <Link to="/child-results">
                                    <Button>View Details</Button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default ParentDashboard;
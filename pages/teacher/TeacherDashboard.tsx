
import React from 'react';
import Card from '../../components/ui/Card';
import { useAuth } from '../../contexts/AuthContext';
import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';

const TeacherDashboard: React.FC = () => {
    const { user } = useAuth();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-neutral">Teacher Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <h3 className="text-xl font-semibold mb-2">My Classes</h3>
                    <p className="text-gray-600">You are assigned to <strong>JSS 1</strong>.</p>
                </Card>
                <Card>
                    <h3 className="text-xl font-semibold mb-2">Quick Actions</h3>
                     <Link to="/enter-results">
                        <Button className="w-full mb-2">Enter Results</Button>
                     </Link>
                     <Button variant="secondary" className="w-full">Manage Attendance</Button>
                </Card>
                <Card>
                    <h3 className="text-xl font-semibold mb-2">Notifications</h3>
                    <p className="text-gray-600">No new notifications.</p>
                </Card>
            </div>
        </div>
    );
};

export default TeacherDashboard;
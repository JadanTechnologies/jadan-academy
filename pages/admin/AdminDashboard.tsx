
import React from 'react';
import Card from '../../components/ui/Card';
import StudentPerformanceChart from '../../components/charts/StudentPerformanceChart';
import { MOCK_STUDENTS, MOCK_TEACHERS } from '../../constants';

const AdminDashboard: React.FC = () => {
    const stats = [
        { title: 'Total Students', value: MOCK_STUDENTS.length, icon: 'fas fa-user-graduate', color: 'bg-primary' },
        { title: 'Total Teachers', value: MOCK_TEACHERS.length, icon: 'fas fa-chalkboard-teacher', color: 'bg-secondary' },
        { title: 'Applicants', value: '125', icon: 'fas fa-file-alt', color: 'bg-accent' },
        { title: 'Classes', value: '6', icon: 'fas fa-school', color: 'bg-yellow-500' },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map(stat => (
                    <Card key={stat.title} className="flex items-center p-4">
                        <div className={`p-4 rounded-full text-white ${stat.color} mr-4`}>
                            <i className={`${stat.icon} fa-2x`}></i>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">{stat.title}</p>
                            <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                 <StudentPerformanceChart />
                 <Card>
                    <h3 className="text-lg font-semibold mb-4">Recent Announcements</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start"><i className="fas fa-bullhorn text-primary mt-1 mr-2"></i><span>Mid-term break starts soon.</span></li>
                      <li className="flex items-start"><i className="fas fa-bullhorn text-primary mt-1 mr-2"></i><span>PTA meeting scheduled for next month.</span></li>
                      <li className="flex items-start"><i className="fas fa-bullhorn text-primary mt-1 mr-2"></i><span>Science fair submissions are now open.</span></li>
                    </ul>
                 </Card>
            </div>
        </div>
    );
};

export default AdminDashboard;

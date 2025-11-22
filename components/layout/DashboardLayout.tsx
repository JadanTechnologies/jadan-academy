
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { useAuth } from '../../contexts/AuthContext';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
    const { user } = useAuth();
    const [isSidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar isSidebarOpen={isSidebarOpen} />
            <div className={`flex-1 flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${isSidebarOpen ? 'md:ml-64' : 'ml-0'}`}>
                <header className="flex justify-between items-center p-4 bg-white shadow-md">
                    <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="text-gray-500 focus:outline-none">
                        <i className="fas fa-bars"></i>
                    </button>
                    <h1 className="text-xl font-semibold text-gray-700">Welcome, {user?.name}</h1>
                    <div className="flex items-center space-x-4">
                        <i className="fas fa-bell text-gray-600"></i>
                        <img className="h-10 w-10 rounded-full object-cover" src={user?.avatarUrl} alt="User Avatar" />
                    </div>
                </header>
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-6">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;

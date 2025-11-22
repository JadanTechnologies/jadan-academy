
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';

interface NavItem {
  path: string;
  icon: string;
  label: string;
  roles: UserRole[];
}

const ALL_NAV_ITEMS: NavItem[] = [
    { path: '/', icon: 'fas fa-tachometer-alt', label: 'Dashboard', roles: [UserRole.Admin, UserRole.Teacher, UserRole.Student, UserRole.Parent] },
    { path: '/manage-students', icon: 'fas fa-user-graduate', label: 'Students', roles: [UserRole.Admin] },
    { path: '/manage-teachers', icon: 'fas fa-chalkboard-teacher', label: 'Teachers', roles: [UserRole.Admin] },
    { path: '/manage-results', icon: 'fas fa-poll', label: 'Results', roles: [UserRole.Admin] },
    { path: '/enter-results', icon: 'fas fa-edit', label: 'Enter Results', roles: [UserRole.Teacher] },
    { path: '/results', icon: 'fas fa-book-reader', label: 'View Results', roles: [UserRole.Student] },
    { path: '/child-results', icon: 'fas fa-child', label: 'Child Results', roles: [UserRole.Parent] },
];

const Sidebar: React.FC<{ isSidebarOpen: boolean }> = ({ isSidebarOpen }) => {
    const { user, logout } = useAuth();
    
    const navItems = ALL_NAV_ITEMS.filter(item => user && item.roles.includes(user.role));

    return (
        <aside className={`fixed inset-y-0 left-0 bg-neutral text-white transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out z-40 w-64`}>
            <div className="flex items-center justify-center h-20 border-b border-gray-700">
                <h1 className="text-2xl font-bold"><i className="fas fa-university mr-2"></i>Jadan</h1>
            </div>
            <nav className="mt-4 flex-1 flex flex-col justify-between h-[calc(100%-5rem)]">
                <div>
                    {navItems.map(item => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/'}
                            className={({ isActive }) => `flex items-center px-6 py-3 text-sm font-medium hover:bg-gray-700 ${isActive ? 'bg-primary' : ''}`}
                        >
                            <i className={`${item.icon} mr-3 w-5 text-center`}></i>
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </div>
                <div>
                     <button onClick={logout} className="flex items-center w-full px-6 py-3 text-sm font-medium hover:bg-red-700 bg-red-600">
                        <i className="fas fa-sign-out-alt mr-3 w-5 text-center"></i>
                        <span>Logout</span>
                    </button>
                </div>
            </nav>
        </aside>
    );
};

export default Sidebar;

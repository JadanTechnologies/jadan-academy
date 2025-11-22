import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import Card from '../../components/ui/Card';

const LoginPage: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.Student);
  const { login, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedRole);
  };

  const roleOptions = [
    { value: UserRole.Student, label: 'Student', icon: 'fas fa-user-graduate' },
    { value: UserRole.Parent, label: 'Parent', icon: 'fas fa-user-friends' },
    { value: UserRole.Teacher, label: 'Teacher', icon: 'fas fa-chalkboard-teacher' },
    { value: UserRole.Admin, label: 'Admin', icon: 'fas fa-user-shield' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4" style={{ backgroundImage: "url('https://picsum.photos/seed/loginbg/1920/1080')", backgroundSize: 'cover' }}>
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-primary"><i className="fas fa-university mr-2"></i>Jadan Academy Portal</h1>
            <p className="text-gray-600">Please select your role to log in</p>
        </div>
        <form onSubmit={handleLogin}>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2">I am a...</label>
            <div className="grid grid-cols-2 gap-4">
              {roleOptions.map(role => (
                <button
                  key={role.value}
                  type="button"
                  onClick={() => setSelectedRole(role.value)}
                  className={`flex flex-col items-center justify-center p-4 border rounded-lg transition-all duration-200 ${selectedRole === role.value ? 'bg-primary text-white border-primary shadow-lg' : 'bg-gray-50 hover:bg-gray-100'}`}
                >
                  <i className={`${role.icon} text-2xl mb-2`}></i>
                  <span className="font-semibold">{role.label}</span>
                </button>
              ))}
            </div>
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
              Username / ID
            </label>
            <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" type="text" placeholder="Enter your ID" defaultValue={`${selectedRole} ID`} />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              Password
            </label>
            <input className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="******************" defaultValue="password" />
          </div>
          <div className="flex items-center justify-between">
            <button className="bg-primary hover:bg-secondary text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline w-full" type="submit">
              Sign In as {selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
};

export default LoginPage;
// src/layouts/MainLayout.jsx
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Home, Pizza, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Button from '../components/ui/Button';

const MainLayout = ({ children, billName }) => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-gray-600 hover:text-indigo-600">
              <Home className="w-6 h-6" />
            </Link>
            <div className="h-6 w-px bg-gray-200" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <Pizza className="w-7 h-7 text-indigo-600" />
              <div>
                <h1 className="text-lg md:text-xl font-bold text-gray-900">SplitBill</h1>
                {billName && <p className="text-xs md:text-sm text-gray-500 truncate">{billName}</p>}
              </div>
            </div>
          </div>
          {isAuthenticated && (
            <Button onClick={handleLogout} variant="ghost" size="icon" title="Logout">
              <LogOut className="w-6 h-6" />
            </Button>
          )}
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default MainLayout;

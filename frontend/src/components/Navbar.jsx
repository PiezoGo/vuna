import React from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const userString = localStorage.getItem('user');
  
  if (!token || !userString) return null;
  const user = JSON.parse(userString);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const isFarmerPage = location.pathname.startsWith('/farmer');

  return (
    <header className="sticky top-0 bg-white border-b border-primary/10 z-40 px-4 py-3 shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <span className="text-2xl font-black tracking-tight text-primary">Vuna</span>
          <span className="text-[10px] bg-primary/10 text-primary font-bold px-2 py-0.5 rounded-full">B2B</span>
        </Link>

        {/* Navigation & Controls */}
        <div className="flex items-center space-x-3">
          {user.role === 'both' && (
            <button
              onClick={() => {
                if (isFarmerPage) {
                  navigate('/buyer/dashboard');
                } else {
                  navigate('/farmer/dashboard');
                }
              }}
              className="text-xs bg-primary/10 text-primary font-semibold px-3 py-2 rounded-lg hover:bg-primary/20 transition duration-200"
            >
              {isFarmerPage ? 'Switch to Buyer Mode' : 'Switch to Farmer Mode'}
            </button>
          )}

          <div className="hidden sm:flex flex-col text-right">
            <span className="text-sm font-semibold text-gray-800">{user.full_name}</span>
            <span className="text-[10px] text-gray-500 capitalize">{user.role === 'both' ? 'Farmer & Buyer' : user.role}</span>
          </div>

          <button
            onClick={handleLogout}
            className="text-xs border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium px-3 py-2 rounded-lg transition duration-200"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();//hook
  const handleLogout = () => {

    localStorage.removeItem('currentUser');
 
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">Hospital Management System</h1>
     
      <button
        onClick={handleLogout}
        className="bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded"
      >
        Logout
      </button>
    </nav>
  );
}

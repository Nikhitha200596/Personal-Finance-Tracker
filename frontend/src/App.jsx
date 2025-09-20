import React from "react";
import { Outlet, Navigate, useLocation, Link, useNavigate } from "react-router-dom";

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem("pft_token");

  // Protect routes (except login/register)
  if (!token && !["/login", "/register"].includes(location.pathname)) {
    return <Navigate to="/login" replace />;
  }

  const handleLogout = () => {
    localStorage.removeItem("pft_token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      {/* Navbar */}
      {token && (
        <nav className="bg-white shadow-md border-b border-gray-200">
          <div className="max-w-5xl mx-auto px-4 py-3 flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-800">💰 PFT</h1>
            <div className="flex gap-4">
              <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
              <Link to="/transactions" className="text-gray-700 hover:text-blue-600">Transactions</Link>
              <button
                onClick={handleLogout}
                className="text-red-600 hover:underline font-semibold"
              >
                Logout
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <main className="flex-1 flex justify-center items-center p-4">
        <div className="w-full max-w-lg">
          <Outlet /> {/* ✅ This will render child pages */}
        </div>
      </main>
    </div>
  );
}

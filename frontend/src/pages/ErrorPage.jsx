import React from "react";
import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <div className="flex items-center justify-center min-h-screen p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-200 text-center">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">404</h1>
        <p className="mb-6 text-gray-600">Oops! The page you’re looking for doesn’t exist.</p>
        <Link
          to="/dashboard"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow-md"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}

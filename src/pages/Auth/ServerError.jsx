// src/pages/ServerError.jsx
import React from "react";
import { Link } from "react-router-dom";

const ServerError = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen bg-gray-50 p-6">
      <h1 className="text-6xl font-bold text-blue-700 mb-4">500</h1>
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">Server Error</h2>
      <p className="text-gray-600 mb-6 text-center">
        The server is currently unreachable. Please try again later.
      </p>
      <Link
        to="/"
        className="px-6 py-2 bg-blue-700 text-white font-semibold rounded hover:bg-blue-800 transition"
      >
        Go to Dashboard
      </Link>
    </div>
  );
};

export default ServerError;

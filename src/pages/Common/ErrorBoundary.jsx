// src/components/ErrorBoundary.jsx
import React from "react";
import { Link } from "react-router-dom";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorInfo: error };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught an error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col justify-center items-center h-screen bg-gray-50 p-6">
          <h1 className="text-6xl font-bold text-blue-700 mb-4">Oops!</h1>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">Something went wrong.</h2>
          <p className="text-gray-600 mb-6 text-center">
            An unexpected error occurred in this section of the app.
          </p>
          <Link
            to="/"
            className="px-6 py-2 bg-blue-700 text-white font-semibold rounded hover:bg-blue-800 transition"
          >
            Go to Dashboard
          </Link>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

import React, { useState } from "react";
import { useParams } from "react-router-dom";

const ResetPassword = () => {
  const { token } = useParams(); // token from URL
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [theme, setTheme] = useState("dark");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(`/api/auth/reset-password/${token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSuccess(data.message || "Password updated successfully!");
        setPassword("");
      } else {
        setError(data.message || "Failed to reset password.");
      }
    } catch (err) {
      setError("Server not responding. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
    document.documentElement.classList.toggle("dark");
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${
        theme === "light" ? "bg-gray-100" : "bg-gray-900"
      }`}
    >
      <div
        className={`w-full max-w-md p-8 rounded-2xl shadow-lg ${
          theme === "light" ? "bg-white" : "bg-gray-800"
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1
            className={`text-2xl font-bold ${
              theme === "light" ? "text-blue-600" : "text-blue-400"
            }`}
          >
            Reset Password
          </h1>
          <button
            onClick={toggleTheme}
            className={`px-3 py-1 rounded-md text-sm border ${
              theme === "light"
                ? "border-gray-300 text-gray-600 hover:bg-gray-200"
                : "border-gray-600 text-gray-300 hover:bg-gray-700"
            }`}
          >
            {theme === "light" ? "Dark" : "Light"} Mode
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className={`block mb-1 text-sm ${
                theme === "light" ? "text-gray-700" : "text-gray-300"
              }`}
            >
              New Password
            </label>
            <input
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                theme === "light"
                  ? "bg-white border-gray-300 text-gray-900"
                  : "bg-gray-700 border-gray-600 text-gray-100"
              }`}
              placeholder="Enter your new password"
            />
          </div>

          {/* Feedback */}
          {error && <p className="text-red-500 text-sm">{error}</p>}
          {success && <p className="text-green-500 text-sm">{success}</p>}

          {/* Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 mt-2 rounded-md text-white font-medium transition-colors duration-200 ${
              loading
                ? "bg-blue-300 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>

        {/* Footer */}
        <p
          className={`text-sm text-center mt-4 ${
            theme === "light" ? "text-gray-600" : "text-gray-400"
          }`}
        >
          Back to{" "}
          <a href="/login" className="text-blue-500 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;

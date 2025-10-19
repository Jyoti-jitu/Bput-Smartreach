// src/pages/Settings.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const Settings = () => {
  const [settings, setSettings] = useState({
    language: "English",
    theme: "light",
    notifications: true,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    const data = await apiRequest({
      url: "/api/user/settings",
      method: "PUT",
      body: settings,
    });

    if (data.success) {
      setMessage("Settings updated successfully!");
    } else {
      setMessage(data.message || "Failed to update settings.");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">Settings</h2>

      {message && <p className="mb-4 text-green-600">{message}</p>}

      <form onSubmit={handleSave} className="space-y-4">
        {/* Language */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold text-gray-700">Language</label>
          <select
            name="language"
            value={settings.language}
            onChange={handleChange}
            className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
            <option value="Spanish">Spanish</option>
          </select>
        </div>

        {/* Theme */}
        <div className="flex flex-col">
          <label className="mb-1 font-semibold text-gray-700">Theme</label>
          <select
            name="theme"
            value={settings.theme}
            onChange={handleChange}
            className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        {/* Notifications */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="notifications"
            checked={settings.notifications}
            onChange={handleChange}
            className="w-5 h-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label className="font-medium text-gray-700">Enable Notifications</label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
};

export default Settings;

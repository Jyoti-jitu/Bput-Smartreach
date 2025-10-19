// src/pages/AdminSettings.jsx
import React, { useState } from "react";
import { apiRequest } from "../utils/api";

const AdminSettings = () => {
  const [formData, setFormData] = useState({
    telephonyAPI: "",
    sttModelPath: "",
    ttsModelPath: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const data = await apiRequest({
      url: "/api/admin/settings",
      method: "PUT",
      body: formData,
    });

    if (data?.success) {
      setMessage("✅ Settings updated successfully!");
    } else {
      setMessage("❌ Failed to update settings.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        Admin Settings
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Telephony API */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Telephony API
          </label>
          <input
            type="text"
            name="telephonyAPI"
            value={formData.telephonyAPI}
            onChange={handleChange}
            placeholder="e.g. asterisk"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* STT Model Path */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            STT Model Path
          </label>
          <input
            type="text"
            name="sttModelPath"
            value={formData.sttModelPath}
            onChange={handleChange}
            placeholder="/models/whisper.cpp"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* TTS Model Path */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            TTS Model Path
          </label>
          <input
            type="text"
            name="ttsModelPath"
            value={formData.ttsModelPath}
            onChange={handleChange}
            placeholder="/models/coqui-tts"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Settings"}
        </button>
      </form>

      {message && (
        <p
          className={`mt-4 text-center font-medium ${
            message.includes("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default AdminSettings;

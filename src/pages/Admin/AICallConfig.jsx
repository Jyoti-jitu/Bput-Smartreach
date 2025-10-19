// src/pages/AICallConfig.jsx
import React, { useState } from "react";
import { apiRequest } from "../utils/api";

const AICallConfig = () => {
  const [formData, setFormData] = useState({
    language: "English",
    model: "coqui-tts",
    schedule: "",
    autoCallEnabled: false,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const data = await apiRequest({
      url: "/api/admin/ai-config",
      method: "POST",
      body: formData,
    });

    if (data.success) {
      setMessage("✅ AI Call Configuration Saved Successfully!");
      setFormData({
        language: "English",
        model: "coqui-tts",
        schedule: "",
        autoCallEnabled: false,
      });
    } else {
      setMessage(data.message || "❌ Failed to save configuration.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">
        AI Call Configuration
      </h2>

      {message && (
        <p
          className={`mb-4 ${
            message.startsWith("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Language */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Language</label>
          <select
            name="language"
            value={formData.language}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="English">English</option>
            <option value="Hindi">Hindi</option>
            <option value="Spanish">Spanish</option>
          </select>
        </div>

        {/* Model */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Model</label>
          <select
            name="model"
            value={formData.model}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="coqui-tts">Coqui TTS</option>
            <option value="openai-tts">OpenAI TTS</option>
            <option value="gpt-voice">GPT Voice</option>
          </select>
        </div>

        {/* Schedule */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Schedule</label>
          <input
            type="text"
            name="schedule"
            placeholder="e.g., daily 10am"
            value={formData.schedule}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        {/* Auto Call Toggle */}
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="autoCallEnabled"
            checked={formData.autoCallEnabled}
            onChange={handleChange}
            className="w-5 h-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label className="font-medium text-gray-700">Enable Auto Calls</label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Saving..." : "Save Configuration"}
        </button>
      </form>
    </div>
  );
};

export default AICallConfig;

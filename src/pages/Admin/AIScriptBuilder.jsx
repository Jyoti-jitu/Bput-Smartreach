// src/pages/AIScriptBuilder.jsx
import React, { useState } from "react";
import { apiRequest } from "../utils/api";

const AIScriptBuilder = () => {
  const [formData, setFormData] = useState({
    scriptName: "",
    language: "English",
    emotion: "friendly",
    scriptContent: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // handle change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // handle submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const data = await apiRequest({
      url: "/api/admin/ai-script",
      method: "POST",
      body: formData,
    });

    if (data.success) {
      setMessage(`✅ Script "${formData.scriptName}" created successfully!`);
      setFormData({
        scriptName: "",
        language: "English",
        emotion: "friendly",
        scriptContent: "",
      });
    } else {
      setMessage(data.message || "❌ Failed to create script.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">AI Script Builder</h2>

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
        {/* Script Name */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Script Name</label>
          <input
            type="text"
            name="scriptName"
            value={formData.scriptName}
            onChange={handleChange}
            required
            placeholder="Enter script name"
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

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

        {/* Emotion */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Emotion</label>
          <select
            name="emotion"
            value={formData.emotion}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="friendly">Friendly</option>
            <option value="formal">Formal</option>
            <option value="enthusiastic">Enthusiastic</option>
            <option value="empathetic">Empathetic</option>
          </select>
        </div>

        {/* Script Content */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Script Content</label>
          <textarea
            name="scriptContent"
            value={formData.scriptContent}
            onChange={handleChange}
            required
            rows="5"
            placeholder="Enter the AI call script content..."
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Creating..." : "Create Script"}
        </button>
      </form>
    </div>
  );
};

export default AIScriptBuilder;

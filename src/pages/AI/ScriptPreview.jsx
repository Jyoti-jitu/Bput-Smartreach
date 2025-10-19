// src/pages/ScriptPreview.jsx
import React, { useState } from "react";
import { apiRequest } from "../utils/api";

const ScriptPreview = () => {
  const [scriptId, setScriptId] = useState("");
  const [language, setLanguage] = useState("English");
  const [audioPreview, setAudioPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setAudioPreview("");
    setError("");

    const data = await apiRequest({
      url: "/api/ai/script-preview",
      method: "POST",
      body: { scriptId, language },
    });

    if (data && data.audioPreview) {
      setAudioPreview(data.audioPreview);
    } else {
      setError("Failed to generate preview.");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">AI Script Preview</h2>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-medium mb-1">Script ID</label>
          <input
            type="text"
            value={scriptId}
            onChange={(e) => setScriptId(e.target.value)}
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">Language</label>
          <input
            type="text"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-700 text-white font-semibold py-2 rounded hover:bg-blue-800 transition"
        >
          {loading ? "Generating Preview..." : "Generate Preview"}
        </button>
      </form>

      {audioPreview && (
        <div className="mt-6">
          <p className="text-gray-700 font-medium mb-2">Audio Preview:</p>
          <audio controls className="w-full">
            <source src={audioPreview} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        </div>
      )}
    </div>
  );
};

export default ScriptPreview;

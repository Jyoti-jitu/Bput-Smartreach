// src/pages/AgentCallInterface.jsx
import React, { useState } from "react";
// import { apiRequest } from "../utils/api";

const AgentCallInterface = () => {
  const [formData, setFormData] = useState({
    leadId: "",
    scriptId: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [callInfo, setCallInfo] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStartCall = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setCallInfo(null);

    const data = await apiRequest({
      url: "/api/agent/start-call",
      method: "POST",
      body: formData,
    });

    if (data && data.callId) {
      setCallInfo(data);
      setMessage("✅ Call initiated successfully!");
    } else {
      setMessage("❌ Failed to initiate call.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-lg mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        Agent Call Interface
      </h2>

      <form onSubmit={handleStartCall} className="space-y-4">
        {/* Lead ID */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Lead ID
          </label>
          <input
            type="text"
            name="leadId"
            value={formData.leadId}
            onChange={handleChange}
            placeholder="Enter lead ID (e.g. l1)"
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Script ID */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Script ID
          </label>
          <input
            type="text"
            name="scriptId"
            value={formData.scriptId}
            onChange={handleChange}
            placeholder="Enter script ID (e.g. 64sc1)"
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Start Call Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Starting..." : "Start Call"}
        </button>
      </form>

      {/* Status Messages */}
      {message && (
        <p
          className={`mt-4 text-center font-medium ${
            message.includes("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}

      {/* Display Call Info */}
      {callInfo && (
        <div className="mt-4 bg-blue-50 p-4 rounded-lg border border-blue-200">
          <p className="text-gray-800">
            <span className="font-semibold text-blue-700">Call ID:</span>{" "}
            {callInfo.callId}
          </p>
          <p className="text-gray-800">
            <span className="font-semibold text-blue-700">Status:</span>{" "}
            {callInfo.status}
          </p>
        </div>
      )}
    </div>
  );
};

export default AgentCallInterface;

// src/pages/AgentCallSummary.jsx
import React, { useState } from "react";
import { apiRequest } from "../utils/api";

const AgentCallSummary = () => {
  const [callId, setCallId] = useState("");
  const [callData, setCallData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFetchSummary = async (e) => {
    e.preventDefault();
    if (!callId.trim()) return;

    setLoading(true);
    setError("");
    setCallData(null);

    const data = await apiRequest({
      url: `/api/agent/call-summary/${callId}`,
      method: "GET",
    });

    if (data && data.summary) {
      setCallData(data);
    } else {
      setError("No call summary found or failed to fetch.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        Call Summary Viewer
      </h2>

      {/* Search Form */}
      <form onSubmit={handleFetchSummary} className="flex items-center gap-3 mb-6">
        <input
          type="text"
          placeholder="Enter Call ID (e.g. call789)"
          value={callId}
          onChange={(e) => setCallId(e.target.value)}
          className="flex-grow border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Fetching..." : "Get Summary"}
        </button>
      </form>

      {/* Loading / Error */}
      {error && <p className="text-red-600 mb-4">{error}</p>}
      {loading && <p className="text-gray-600">Loading call summary...</p>}

      {/* Summary Data */}
      {callData && (
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
          <p className="mb-3">
            <span className="font-semibold text-blue-700">Transcript:</span>{" "}
            <span className="text-gray-800">{callData.transcript}</span>
          </p>
          <p className="mb-3">
            <span className="font-semibold text-blue-700">Sentiment:</span>{" "}
            <span
              className={`capitalize font-semibold ${
                callData.sentiment === "positive"
                  ? "text-green-600"
                  : callData.sentiment === "negative"
                  ? "text-red-600"
                  : "text-yellow-600"
              }`}
            >
              {callData.sentiment}
            </span>
          </p>
          <p>
            <span className="font-semibold text-blue-700">Summary:</span>{" "}
            <span className="text-gray-800">{callData.summary}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export default AgentCallSummary;

// src/pages/AIVoiceMonitor.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const AIVoiceMonitor = ({ callId }) => {
  const [callData, setCallData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCallData = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: `/api/ai/live-call/${callId}`,
        method: "GET",
      });

      if (data && data.transcription !== undefined) {
        setCallData(data);
      } else {
        setError("Failed to load live call data.");
      }
      setLoading(false);
    };

    fetchCallData();
  }, [callId]);

  return (
    <div className="max-w-3xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">Live Call Monitor</h2>

      {loading ? (
        <p className="text-gray-600">Loading call data...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : callData ? (
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded shadow-sm">
            <p className="text-gray-800 font-medium">Transcription:</p>
            <p className="text-gray-700 mt-1">{callData.transcription}</p>
          </div>
          <div className="bg-white p-4 rounded shadow-sm border border-gray-200">
            <p className="text-gray-800 font-medium">Sentiment:</p>
            <p
              className={`mt-1 font-semibold ${
                callData.sentiment === "positive"
                  ? "text-green-600"
                  : callData.sentiment === "negative"
                  ? "text-red-600"
                  : "text-gray-600"
              }`}
            >
              {callData.sentiment}
            </p>
          </div>
        </div>
      ) : (
        <p className="text-gray-500">No call data available.</p>
      )}
    </div>
  );
};

export default AIVoiceMonitor;

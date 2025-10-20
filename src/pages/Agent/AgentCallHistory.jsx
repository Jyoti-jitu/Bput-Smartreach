// src/pages/AgentCallHistory.jsx
import React, { useEffect, useState } from "react";
// import { apiRequest } from "../utils/api";

const AgentCallHistory = () => {
  const [calls, setCalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCalls = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/agent/calls",
        method: "GET",
      });

      if (Array.isArray(data)) {
        setCalls(data);
      } else {
        setError("Failed to load call history.");
      }
      setLoading(false);
    };

    fetchCalls();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        Call History
      </h2>

      {loading ? (
        <p className="text-gray-600">Loading call history...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : calls.length === 0 ? (
        <p className="text-gray-500">No calls found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-blue-100 text-blue-800">
              <tr>
                <th className="py-2 px-4 text-left">Call ID</th>
                <th className="py-2 px-4 text-left">Lead</th>
                <th className="py-2 px-4 text-left">Status</th>
                <th className="py-2 px-4 text-left">Sentiment</th>
              </tr>
            </thead>
            <tbody>
              {calls.map((call) => (
                <tr
                  key={call.id}
                  className="border-t hover:bg-blue-50 transition"
                >
                  <td className="py-2 px-4">{call.id}</td>
                  <td className="py-2 px-4 font-medium text-gray-800">{call.lead}</td>
                  <td
                    className={`py-2 px-4 capitalize font-semibold ${
                      call.status === "completed"
                        ? "text-green-600"
                        : call.status === "pending"
                        ? "text-yellow-600"
                        : "text-gray-700"
                    }`}
                  >
                    {call.status}
                  </td>
                  <td
                    className={`py-2 px-4 capitalize font-medium ${
                      call.sentiment === "positive"
                        ? "text-green-600"
                        : call.sentiment === "negative"
                        ? "text-red-600"
                        : "text-gray-600"
                    }`}
                  >
                    {call.sentiment}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AgentCallHistory;

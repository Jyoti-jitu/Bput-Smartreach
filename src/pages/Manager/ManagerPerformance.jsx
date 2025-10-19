// src/pages/ManagerPerformance.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const ManagerPerformance = () => {
  const [performance, setPerformance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPerformance = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/manager/performance",
        method: "GET",
      });

      if (Array.isArray(data)) {
        setPerformance(data);
      } else {
        setError("Failed to load performance data.");
      }
      setLoading(false);
    };

    fetchPerformance();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        Team Performance
      </h2>

      {loading ? (
        <p className="text-gray-600">Loading performance data...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : performance.length === 0 ? (
        <p className="text-gray-500">No performance data available.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-blue-100 text-blue-800">
              <tr>
                <th className="py-2 px-4 text-left">Agent</th>
                <th className="py-2 px-4 text-left">Calls Made</th>
                <th className="py-2 px-4 text-left">Positive Feedback</th>
              </tr>
            </thead>
            <tbody>
              {performance.map((agent, i) => (
                <tr key={i} className="border-t hover:bg-blue-50 transition">
                  <td className="py-2 px-4 font-medium text-gray-800">{agent.agent}</td>
                  <td className="py-2 px-4">{agent.calls}</td>
                  <td className="py-2 px-4 text-green-600 font-semibold">{agent.positive}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManagerPerformance;

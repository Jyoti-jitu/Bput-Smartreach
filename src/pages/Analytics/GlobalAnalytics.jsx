// src/pages/GlobalAnalytics.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const GlobalAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/analytics/global",
        method: "GET",
      });

      if (data && data.totalCalls !== undefined) {
        setAnalytics(data);
      } else {
        setError("Failed to load global analytics.");
      }
      setLoading(false);
    };

    fetchAnalytics();
  }, []);

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading global analytics...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <div className="max-w-4xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
      <h2 className="text-2xl font-semibold text-blue-700 col-span-full mb-4 text-center">
        Global Analytics
      </h2>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-600 font-medium mb-2">Total Calls</p>
        <p className="text-blue-700 font-bold text-xl">{analytics.totalCalls}</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-600 font-medium mb-2">Average Sentiment</p>
        <p className="text-green-600 font-bold text-xl">{(analytics.avgSentiment * 100).toFixed(1)}%</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md col-span-full">
        <p className="text-gray-600 font-medium mb-2">Top Performers</p>
        <ul className="list-disc list-inside text-gray-800">
          {analytics.topPerformers.map((agent, idx) => (
            <li key={idx}>{agent}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default GlobalAnalytics;

// src/pages/ManagerAnalytics.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const ManagerAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/manager/analytics",
        method: "GET",
      });

      if (data && data.callsPerDay) {
        setAnalytics(data);
      } else {
        setError("Failed to load analytics data.");
      }
      setLoading(false);
    };

    fetchAnalytics();
  }, []);

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading analytics...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <div className="max-w-5xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
      <h2 className="text-2xl font-semibold text-blue-700 col-span-full mb-4 text-center">
        Manager Analytics
      </h2>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-600 font-medium mb-2">Calls Per Day</p>
        <ul className="list-disc list-inside text-gray-800">
          {analytics.callsPerDay.map((calls, idx) => (
            <li key={idx}>Day {idx + 1}: {calls} calls</li>
          ))}
        </ul>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-600 font-medium mb-2">Sentiment Ratio</p>
        <p className="text-green-600 font-bold text-xl">{(analytics.sentimentRatio * 100).toFixed(1)}%</p>
      </div>
    </div>
  );
};

export default ManagerAnalytics;

// src/pages/AdminAnalytics.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const AdminAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/admin/analytics",
        method: "GET",
      });

      if (data && data.leadsConverted !== undefined) {
        setAnalytics(data);
      } else {
        setError("Failed to load analytics.");
      }
      setLoading(false);
    };

    fetchAnalytics();
  }, []);

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading analytics...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-600">{error}</p>;

  const cards = [
    { title: "Leads Converted", value: analytics.leadsConverted },
    { title: "Total Calls", value: analytics.totalCalls },
    { title: "Positive Sentiment (%)", value: analytics.positiveSentiment },
    { title: "Avg. Call Duration", value: analytics.avgCallDuration },
  ];

  return (
    <div className="max-w-6xl mx-auto mt-6">
      <h2 className="text-2xl font-semibold text-blue-700 mb-6">
        Analytics Overview
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition flex flex-col justify-center items-center"
          >
            <p className="text-gray-500 font-medium">{card.title}</p>
            <p className="text-3xl font-bold text-blue-700 mt-2">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminAnalytics;

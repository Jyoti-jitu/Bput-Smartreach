// src/pages/LeadAnalytics.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const LeadAnalytics = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/analytics/leads",
        method: "GET",
      });

      if (data && data.leads !== undefined) {
        setAnalytics(data);
      } else {
        setError("Failed to load lead analytics.");
      }
      setLoading(false);
    };

    fetchAnalytics();
  }, []);

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading lead analytics...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <div className="max-w-4xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-600 font-medium mb-2">Total Leads</p>
        <p className="text-blue-700 font-bold text-xl">{analytics.leads}</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-600 font-medium mb-2">Converted Leads</p>
        <p className="text-green-600 font-bold text-xl">{analytics.converted}</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <p className="text-gray-600 font-medium mb-2">Conversion Rate</p>
        <p className="text-blue-700 font-bold text-xl">{analytics.conversionRate}</p>
      </div>
    </div>
  );
};

export default LeadAnalytics;

// src/pages/ManagerConversions.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const ManagerConversions = () => {
  const [conversions, setConversions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchConversions = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/manager/conversions",
        method: "GET",
      });

      if (data && data.totalLeads !== undefined) {
        setConversions(data);
      } else {
        setError("Failed to load conversion stats.");
      }

      setLoading(false);
    };

    fetchConversions();
  }, []);

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading conversion stats...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-600">{error}</p>;

  return (
    <div className="max-w-md mx-auto mt-8 grid grid-cols-1 gap-4">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4 text-center">
        Conversion Stats
      </h2>

      <div className="bg-white p-6 rounded-lg shadow-md flex justify-between items-center">
        <p className="text-gray-600 font-medium">Total Leads</p>
        <p className="text-blue-700 font-bold text-xl">{conversions.totalLeads}</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md flex justify-between items-center">
        <p className="text-gray-600 font-medium">Converted Leads</p>
        <p className="text-green-600 font-bold text-xl">{conversions.converted}</p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md flex justify-between items-center">
        <p className="text-gray-600 font-medium">Conversion Rate</p>
        <p className="text-blue-700 font-bold text-xl">{conversions.rate}</p>
      </div>
    </div>
  );
};

export default ManagerConversions;

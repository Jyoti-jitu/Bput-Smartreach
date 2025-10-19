// src/pages/ManagerSentiment.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const ManagerSentiment = () => {
  const [sentiments, setSentiments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSentiments = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/manager/sentiments",
        method: "GET",
      });

      if (Array.isArray(data)) {
        setSentiments(data);
      } else {
        setError("Failed to load sentiment data.");
      }
      setLoading(false);
    };

    fetchSentiments();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        Sentiment Trends
      </h2>

      {loading ? (
        <p className="text-gray-600">Loading sentiment data...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : sentiments.length === 0 ? (
        <p className="text-gray-500">No sentiment data available.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-blue-100 text-blue-800">
              <tr>
                <th className="py-2 px-4 text-left">Date</th>
                <th className="py-2 px-4 text-left">Positive</th>
                <th className="py-2 px-4 text-left">Negative</th>
              </tr>
            </thead>
            <tbody>
              {sentiments.map((item, i) => (
                <tr key={i} className="border-t hover:bg-blue-50 transition">
                  <td className="py-2 px-4 font-medium text-gray-800">{item.date}</td>
                  <td className="py-2 px-4 text-green-600 font-semibold">{item.positive}</td>
                  <td className="py-2 px-4 text-red-600 font-semibold">{item.negative}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManagerSentiment;

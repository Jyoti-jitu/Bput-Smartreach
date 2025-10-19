// src/pages/ManagerFeedback.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const ManagerFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeedbacks = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/manager/feedbacks",
        method: "GET",
      });

      if (Array.isArray(data)) {
        setFeedbacks(data);
      } else {
        setError("Failed to load feedbacks.");
      }
      setLoading(false);
    };

    fetchFeedbacks();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">Team Feedback</h2>

      {loading ? (
        <p className="text-gray-600">Loading feedbacks...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : feedbacks.length === 0 ? (
        <p className="text-gray-500">No feedback available.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-blue-100 text-blue-800">
              <tr>
                <th className="py-2 px-4 text-left">Lead</th>
                <th className="py-2 px-4 text-left">Summary</th>
                <th className="py-2 px-4 text-left">Rating</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map((fb, i) => (
                <tr key={i} className="border-t hover:bg-blue-50 transition">
                  <td className="py-2 px-4 font-medium text-gray-800">{fb.lead}</td>
                  <td className="py-2 px-4 text-gray-700">{fb.summary}</td>
                  <td className="py-2 px-4 font-semibold text-yellow-600">{fb.rating} ⭐</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManagerFeedback;

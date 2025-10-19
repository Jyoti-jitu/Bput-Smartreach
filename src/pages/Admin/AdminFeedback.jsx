// src/pages/AdminFeedback.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const AdminFeedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFeedback = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/admin/feedback",
        method: "GET",
      });

      if (data && Array.isArray(data)) {
        setFeedbacks(data);
      } else {
        setError("Failed to load feedbacks.");
      }
      setLoading(false);
    };

    fetchFeedback();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-6 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">
        Customer Feedback
      </h2>

      {loading ? (
        <p className="text-gray-600">Loading feedback...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : feedbacks.length === 0 ? (
        <p className="text-gray-500">No feedback available.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {feedbacks.map((fb) => (
            <div
              key={fb.id}
              className={`border p-4 rounded-lg shadow-sm hover:shadow-md transition ${
                fb.sentiment === "positive"
                  ? "border-green-400 bg-green-50"
                  : fb.sentiment === "negative"
                  ? "border-red-400 bg-red-50"
                  : "border-gray-300 bg-gray-50"
              }`}
            >
              <h3 className="font-semibold text-gray-800">{fb.lead}</h3>
              <p
                className={`capitalize font-medium mt-1 ${
                  fb.sentiment === "positive"
                    ? "text-green-700"
                    : fb.sentiment === "negative"
                    ? "text-red-700"
                    : "text-gray-700"
                }`}
              >
                Sentiment: {fb.sentiment}
              </p>
              <p className="mt-2 text-gray-700">{fb.summary}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminFeedback;

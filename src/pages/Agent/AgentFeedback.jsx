// src/pages/AgentFeedback.jsx
import React, { useState } from "react";
import { apiRequest } from "../utils/api";

const AgentFeedback = () => {
  const [formData, setFormData] = useState({
    leadId: "",
    feedbackText: "",
    rating: 5,
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const data = await apiRequest({
      url: "/api/agent/feedback",
      method: "POST",
      body: formData,
    });

    if (data?.success) {
      setMessage("✅ Feedback submitted successfully!");
      setFormData({
        leadId: "",
        feedbackText: "",
        rating: 5,
      });
    } else {
      setMessage("❌ Failed to submit feedback.");
    }

    setLoading(false);
  };

  return (
    <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        Submit Feedback
      </h2>

      {message && (
        <p
          className={`mb-4 text-center font-medium ${
            message.startsWith("✅") ? "text-green-600" : "text-red-600"
          }`}
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Lead ID */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Lead ID</label>
          <input
            type="text"
            name="leadId"
            value={formData.leadId}
            onChange={handleChange}
            placeholder="Enter lead ID (e.g., l1)"
            required
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Feedback Text */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Feedback</label>
          <textarea
            name="feedbackText"
            value={formData.feedbackText}
            onChange={handleChange}
            rows="4"
            placeholder="Enter your feedback..."
            required
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Rating */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Rating</label>
          <select
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {[5, 4, 3, 2, 1].map((r) => (
              <option key={r} value={r}>
                {r} Star{r > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>
    </div>
  );
};

export default AgentFeedback;

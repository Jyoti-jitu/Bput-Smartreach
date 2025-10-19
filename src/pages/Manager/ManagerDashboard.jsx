// src/pages/ManagerDashboard.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const ManagerDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/manager/dashboard",
        method: "GET",
      });

      if (data && data.teamSize !== undefined) {
        setDashboard(data);
      } else {
        setError("Failed to load manager dashboard.");
      }

      setLoading(false);
    };

    fetchDashboard();
  }, []);

  if (loading)
    return <p className="text-center mt-10 text-gray-600">Loading dashboard...</p>;

  if (error)
    return <p className="text-center mt-10 text-red-600">{error}</p>;

  const cards = [
    { title: "Team Size", value: dashboard.teamSize },
    { title: "Calls Today", value: dashboard.callsToday },
    { title: "Average Sentiment", value: dashboard.avgSentiment },
  ];

  return (
    <div className="max-w-5xl mx-auto mt-6">
      <h2 className="text-2xl font-semibold text-blue-700 mb-6">
        Manager Dashboard
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition flex flex-col justify-center items-center"
          >
            <p className="text-gray-500 font-medium">{card.title}</p>
            <p
              className={`text-3xl font-bold mt-2 ${
                card.title === "Average Sentiment" ? "text-green-600" : "text-blue-700"
              }`}
            >
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManagerDashboard;

// src/pages/AgentNotifications.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const AgentNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchNotifications = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/agent/notifications",
        method: "GET",
      });

      if (Array.isArray(data)) {
        setNotifications(data);
      } else {
        setError("Failed to load notifications.");
      }
      setLoading(false);
    };

    fetchNotifications();
  }, []);

  return (
    <div className="max-w-4xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        Notifications
      </h2>

      {loading ? (
        <p className="text-gray-600">Loading notifications...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : notifications.length === 0 ? (
        <p className="text-gray-500">No notifications available.</p>
      ) : (
        <ul className="space-y-3">
          {notifications.map((notif) => (
            <li
              key={notif.id}
              className="bg-blue-50 border border-blue-200 rounded-lg p-3 shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-800">{notif.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default AgentNotifications;

// src/pages/Notifications.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotifications = async () => {
      const data = await apiRequest({ url: "/api/notifications" });
      if (Array.isArray(data)) setNotifications(data);
      setLoading(false);
    };
    fetchNotifications();
  }, []);

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">Notifications</h2>

      {loading ? (
        <p>Loading notifications...</p>
      ) : notifications.length === 0 ? (
        <p className="text-gray-500">No notifications available.</p>
      ) : (
        <ul className="space-y-2">
          {notifications.map((notif) => (
            <li
              key={notif.id}
              className={`p-3 border rounded flex justify-between items-center ${
                notif.read ? "bg-gray-100 text-gray-700" : "bg-blue-50 font-medium text-blue-700"
              }`}
            >
              <span>{notif.message}</span>
              <span className="text-sm text-gray-500">{notif.read ? "Read" : "Unread"}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Notifications;

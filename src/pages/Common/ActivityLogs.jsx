// src/pages/ActivityLogs.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const ActivityLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      const data = await apiRequest({ url: "/api/activity/logs" });
      if (Array.isArray(data)) {
        setLogs(data);
      }
      setLoading(false);
    };
    fetchLogs();
  }, []);

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">Activity Logs</h2>

      {loading ? (
        <p>Loading activity logs...</p>
      ) : logs.length === 0 ? (
        <p className="text-gray-500">No activity logs found.</p>
      ) : (
        <table className="w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-blue-100">
              <th className="border px-4 py-2 text-left">ID</th>
              <th className="border px-4 py-2 text-left">Action</th>
              <th className="border px-4 py-2 text-left">Time</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-gray-100">
                <td className="border px-4 py-2">{log.id}</td>
                <td className="border px-4 py-2">{log.action}</td>
                <td className="border px-4 py-2">{new Date(log.time).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ActivityLogs;

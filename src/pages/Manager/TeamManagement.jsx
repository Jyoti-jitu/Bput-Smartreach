// src/pages/TeamManagement.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const TeamManagement = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTeam = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/manager/team",
        method: "GET",
      });

      if (Array.isArray(data)) {
        setTeam(data);
      } else {
        setError("Failed to load team data.");
      }
      setLoading(false);
    };

    fetchTeam();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">Team Management</h2>

      {loading ? (
        <p className="text-gray-600">Loading team data...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : team.length === 0 ? (
        <p className="text-gray-500">No team members found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-blue-100 text-blue-800">
              <tr>
                <th className="py-2 px-4 text-left">Agent ID</th>
                <th className="py-2 px-4 text-left">Name</th>
                <th className="py-2 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {team.map((member) => (
                <tr key={member.id} className="border-t hover:bg-blue-50 transition">
                  <td className="py-2 px-4 font-medium text-gray-800">{member.id}</td>
                  <td className="py-2 px-4 text-gray-700">{member.name}</td>
                  <td
                    className={`py-2 px-4 font-semibold ${
                      member.status === "active" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {member.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TeamManagement;


// src/pages/AgentLeads.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const AgentLeads = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchLeads = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/agent/leads",
        method: "GET",
      });

      if (Array.isArray(data)) {
        setLeads(data);
      } else {
        setError("Failed to load leads.");
      }

      setLoading(false);
    };

    fetchLeads();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-8 bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold text-blue-700 mb-4">
        My Assigned Leads
      </h2>

      {loading ? (
        <p className="text-gray-600">Loading leads...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : leads.length === 0 ? (
        <p className="text-gray-500">No leads assigned.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-blue-100 text-blue-800">
              <tr>
                <th className="py-2 px-4 text-left">Lead ID</th>
                <th className="py-2 px-4 text-left">Name</th>
                <th className="py-2 px-4 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-t hover:bg-blue-50 transition"
                >
                  <td className="py-2 px-4">{lead.id}</td>
                  <td className="py-2 px-4 font-medium text-gray-800">{lead.name}</td>
                  <td
                    className={`py-2 px-4 capitalize font-semibold ${
                      lead.status === "completed"
                        ? "text-green-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {lead.status}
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

export default AgentLeads;

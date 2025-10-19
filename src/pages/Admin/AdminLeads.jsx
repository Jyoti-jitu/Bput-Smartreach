// src/pages/AdminLeads.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const AdminLeads = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    source: "",
    assignedTo: "",
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch leads
  const fetchLeads = async () => {
    setLoading(true);
    const data = await apiRequest({ url: "/api/admin/leads" });
    if (Array.isArray(data)) setLeads(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // Handle form change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add new lead
  const handleAddLead = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const data = await apiRequest({
      url: "/api/admin/leads",
      method: "POST",
      body: formData,
    });

    if (data.success) {
      setMessage("Lead created successfully!");
      setFormData({ name: "", email: "", mobile: "", source: "", assignedTo: "" });
      fetchLeads();
    } else {
      setMessage(data.message || "Failed to create lead.");
    }
    setSaving(false);
  };

  return (
    <div className="max-w-6xl mx-auto mt-6 space-y-6">
      {/* Add Lead Form */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-blue-700">Add New Lead</h2>
        {message && <p className="mb-4 text-green-600">{message}</p>}
        <form onSubmit={handleAddLead} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="text"
            name="mobile"
            placeholder="Mobile"
            value={formData.mobile}
            onChange={handleChange}
            className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <input
            type="text"
            name="source"
            placeholder="Source (e.g., Email, Call)"
            value={formData.source}
            onChange={handleChange}
            className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            name="assignedTo"
            placeholder="Assigned To (Agent ID)"
            value={formData.assignedTo}
            onChange={handleChange}
            className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            disabled={saving}
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition col-span-full"
          >
            {saving ? "Saving..." : "Add Lead"}
          </button>
        </form>
      </div>

      {/* Leads Table */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-blue-700">Leads List</h2>
        {loading ? (
          <p>Loading leads...</p>
        ) : leads.length === 0 ? (
          <p className="text-gray-500">No leads found.</p>
        ) : (
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-blue-100">
                <th className="border px-4 py-2">Name</th>
                <th className="border px-4 py-2">Email</th>
                <th className="border px-4 py-2">Mobile</th>
                <th className="border px-4 py-2">Source</th>
                <th className="border px-4 py-2">Assigned To</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-100">
                  <td className="border px-4 py-2">{lead.name}</td>
                  <td className="border px-4 py-2">{lead.email}</td>
                  <td className="border px-4 py-2">{lead.mobile}</td>
                  <td className="border px-4 py-2">{lead.source}</td>
                  <td className="border px-4 py-2">{lead.assignedTo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default AdminLeads;

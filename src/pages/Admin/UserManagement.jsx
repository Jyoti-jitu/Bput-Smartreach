// src/pages/UserManagement.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", role: "manager" });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch users
  const fetchUsers = async () => {
    setLoading(true);
    const data = await apiRequest({ url: "/api/admin/users" });
    if (Array.isArray(data)) setUsers(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle form change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add new user
  const handleAddUser = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const data = await apiRequest({
      url: "/api/admin/users",
      method: "POST",
      body: formData,
    });

    if (data.success) {
      setMessage("User added successfully!");
      setFormData({ name: "", email: "", password: "", role: "manager" });
      fetchUsers();
    } else {
      setMessage(data.message || "Failed to add user.");
    }
    setSaving(false);
  };

  // Delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    const data = await apiRequest({
      url: `/api/admin/users/${id}`,
      method: "DELETE",
    });
    if (data.success) {
      fetchUsers();
    } else {
      alert(data.message || "Failed to delete user.");
    }
  };

  return (
    <div className="max-w-6xl mx-auto mt-6 space-y-6">
      {/* Add User Form */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-blue-700">Add New User</h2>
        {message && <p className="mb-4 text-green-600">{message}</p>}
        <form onSubmit={handleAddUser} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="manager">Manager</option>
            <option value="agent">Agent</option>
            <option value="admin">Admin</option>
          </select>
          <button
            type="submit"
            disabled={saving}
            className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition col-span-full"
          >
            {saving ? "Saving..." : "Add User"}
          </button>
        </form>
      </div>

      {/* User Table */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-4 text-blue-700">User List</h2>
        {loading ? (
          <p>Loading users...</p>
        ) : users.length === 0 ? (
          <p className="text-gray-500">No users found.</p>
        ) : (
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-blue-100">
                <th className="border px-4 py-2">Name</th>
                <th className="border px-4 py-2">Email</th>
                <th className="border px-4 py-2">Role</th>
                <th className="border px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-100">
                  <td className="border px-4 py-2">{user.name}</td>
                  <td className="border px-4 py-2">{user.email}</td>
                  <td className="border px-4 py-2">{user.role}</td>
                  <td className="border px-4 py-2">
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default UserManagement;

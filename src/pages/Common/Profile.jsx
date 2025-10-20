// src/pages/Profile.jsx
import React, { useEffect, useState } from "react";
// import { apiRequest } from "../utils/api";

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ name: "", mobile: "" });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const data = await apiRequest({ url: "/api/user/profile" });
      if (data.success !== false) {
        setProfile(data);
        setFormData({ name: data.name, mobile: data.mobile });
      }
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    const data = await apiRequest({
      url: "/api/user/profile",
      method: "PUT",
      body: formData,
    });
    if (data.success) {
      setProfile({ ...profile, ...formData });
      setMessage("Profile updated successfully!");
      setEditMode(false);
    } else {
      setMessage(data.message || "Update failed.");
    }
    setSaving(false);
  };

  if (loading) return <p className="text-center mt-10">Loading profile...</p>;

  if (!profile) return <p className="text-center mt-10 text-red-500">Failed to load profile.</p>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-blue-700">My Profile</h2>

      <div className="flex items-center space-x-6 mb-6">
        <img
          src={profile.avatar}
          alt="Avatar"
          className="w-24 h-24 rounded-full border-2 border-blue-500 object-cover"
        />
        <div>
          <p className="text-lg font-medium">{profile.name}</p>
          <p className="text-gray-600">{profile.role}</p>
        </div>
      </div>

      {message && <p className="mb-4 text-green-600">{message}</p>}

      {editMode ? (
        <form onSubmit={handleSave} className="space-y-4">
          <div className="flex items-center">
            <label className="w-32 font-semibold text-gray-700">Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="flex-1 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="flex items-center">
            <label className="w-32 font-semibold text-gray-700">Mobile:</label>
            <input
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className="flex-1 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={saving}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              {saving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setEditMode(false)}
              className="px-4 py-2 border rounded hover:bg-gray-100 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-2">
          <div className="flex">
            <span className="w-32 font-semibold text-gray-700">Email:</span>
            <span>{profile.email}</span>
          </div>
          <div className="flex">
            <span className="w-32 font-semibold text-gray-700">Mobile:</span>
            <span>{profile.mobile}</span>
          </div>
          <div className="flex">
            <span className="w-32 font-semibold text-gray-700">ID:</span>
            <span>{profile.id}</span>
          </div>
          <button
            onClick={() => setEditMode(true)}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            Edit Profile
          </button>
        </div>
      )}
    </div>
  );
};

export default Profile;

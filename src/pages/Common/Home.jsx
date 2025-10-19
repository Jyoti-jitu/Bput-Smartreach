// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../utils/api";
import Loading from "../components/Loading";

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRole = async () => {
      setLoading(true);
      const data = await apiRequest({
        url: "/api/user/role",
        method: "GET",
      });

      if (data && data.role && data.redirect) {
        navigate(data.redirect);
      } else {
        setError("Failed to determine user role.");
      }
      setLoading(false);
    };

    fetchRole();
  }, [navigate]);

  if (loading) return <Loading />;

  return (
    <div className="flex justify-center items-center h-screen bg-gray-50 p-6">
      {error && <p className="text-red-600 text-lg">{error}</p>}
    </div>
  );
};

export default Home;

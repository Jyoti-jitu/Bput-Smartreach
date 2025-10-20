// src/pages/AdminDashboard.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";
import AdminAnalytics from "./AdminAnalytics";
import AdminFeedback from "./AdminFeedback";
import AdminLeads from "./AdminLeads";
import AdminSettings from "./AdminSettings";
import AICallConfig from "./AICallConfig";
import AIScriptBuilder from "./AIScriptBuilder";
import UserManagement from "./UserManagement";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      const data = await apiRequest({ url: "/api/admin/stats" });
      if (data.success !== false) {
        setStats(data);
      }
      setLoading(false);
    };
    fetchStats();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading dashboard...</p>;
  if (!stats) return <p className="text-center mt-10 text-red-500">Failed to load stats.</p>;

  const statCards = [
    { title: "Total Users", value: stats.totalUsers },
    { title: "Total Leads", value: stats.totalLeads },
    { title: "AI Calls Today", value: stats.aiCallsToday },
    { title: "Positive Sentiment (%)", value: stats.positiveSentiment },
  ];

  return (
    // <div className="max-w-6xl mx-auto mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
    //   {statCards.map((card, idx) => (
    //     <div
    //       key={idx}
    //       className="bg-white p-6 rounded-lg shadow-md flex flex-col justify-center items-center hover:shadow-lg transition"
    //     >
    //       <p className="text-gray-500 font-medium">{card.title}</p>
    //       <p className="text-3xl font-bold text-blue-700 mt-2">{card.value}</p>
    //     </div>
    //   ))}
    // </div>
<>
<AdminAnalytics />
<AdminFeedback />
<AdminLeads />
<AdminSettings />
<AICallConfig />
<AIScriptBuilder />
<UserManagement />
</>
    
  );
};

export default AdminDashboard;


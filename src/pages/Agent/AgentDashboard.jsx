// src/pages/AgentDashboard.jsx
import React, { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";
import AgentCallHistory from "./AgentCallHistory";
import AgentFeedback from "./AgentFeedback";
import AgentCallSummary from "./AgentCallSummary";
import AgentCallInterface from "./AgentCallInterface";
import AgentLeads from "./AgentLeads";
import AgentNotifications from "./AgentNotifications";

const AgentDashboard = () => {
  // const [stats, setStats] = useState(null);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState("");

  // useEffect(() => {
  //   const fetchAgentStats = async () => {
  //     setLoading(true);
  //     const data = await apiRequest({
  //       url: "/api/agent/dashboard",
  //       method: "GET",
  //     });

  //     if (data && data.assignedLeads !== undefined) {
  //       setStats(data);
  //     } else {
  //       setError("Failed to load agent dashboard data.");
  //     }

  //     setLoading(false);
  //   };

  //   fetchAgentStats();
  // }, []);

  // if (loading)
  //   return <p className="text-center mt-10 text-gray-600">Loading dashboard...</p>;

  // if (error)
  //   return <p className="text-center mt-10 text-red-600">{error}</p>;

  // const cards = [
  //   { title: "Assigned Leads", value: stats.assignedLeads },
  //   { title: "Calls Made Today", value: stats.callsMadeToday },
  //   { title: "Positive Feedback", value: stats.positiveFeedback },
  // ];

  return (
  <>
  
    {/* <div className="max-w-5xl mx-auto mt-6">
      <h2 className="text-2xl font-semibold text-blue-700 mb-6">
        Agent Dashboard
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <div
            key={i}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition flex flex-col justify-center items-center"
          >
            <p className="text-gray-500 font-medium">{card.title}</p>
            <p className="text-3xl font-bold text-blue-700 mt-2">{card.value}</p>
          </div>
        ))}
      </div>
    </div> */}




    <AgentCallHistory />
    <AgentFeedback />
    <AgentCallSummary />
    <AgentCallInterface />
    <AgentLeads />
    <AgentNotifications />
  </>
  );
};

export default AgentDashboard;

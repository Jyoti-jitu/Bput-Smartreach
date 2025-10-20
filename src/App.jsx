import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// === Auth Pages ===
import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword from "./pages/Auth/ResetPassword";

// === Common Pages ===
import Home from "./pages/Common/Home";
import Profile from "./pages/Common/Profile";
import ActivityLogs from "./pages/Common/ActivityLogs";
import Notifications from "./pages/Common/Notifications";
import Settings from "./pages/Common/Settings";

// === Admin Pages ===
import AdminDashboard from "./pages/Admin/AdminDashboard";
import UserManagement from "./pages/Admin/UserManagement";
import AdminLeads from "./pages/Admin/AdminLeads";
import AIScriptBuilder from "./pages/Admin/AIScriptBuilder";
import AICallConfig from "./pages/Admin/AICallConfig";
import AdminFeedback from "./pages/Admin/AdminFeedback";
import AdminAnalytics from "./pages/Admin/AdminAnalytics";
import AdminSettings from "./pages/Admin/AdminSettings";

// === Agent Pages ===
import AgentCallHistory from "./pages/Agent/AgentCallHistory";
import AgentFeedback from "./pages/Agent/AgentFeedback";
import AgentCallSummary from "./pages/Agent/AgentCallSummary";
import AgentCallInterface from "./pages/Agent/AgentCallInterface";
import AgentLeads from "./pages/Agent/AgentLeads";
import AgentNotifications from "./pages/Agent/AgentNotifications";
import AgentDashboard from "./pages/Agent/AgentDashboard";

function App() {
  return (
    <Router>
      {/* Navigation Bar */}
      <nav className="p-4 bg-gray-100 flex flex-wrap gap-4">
        {/* Auth */}
        <Link to="/login" className="text-blue-500 hover:underline">Login</Link>
        

        {/* Common */}
        <Link to="/" className="text-green-600 hover:underline">Home</Link>

        {/* Admin */}
        <Link to="/admin/dashboard" className="text-purple-600 hover:underline">Admin Dashboard</Link>
        
        {/* AGENT */}
        <Link to="/agent/dashboard" className="text-purple-600 hover:underline">Agent Dashboard</Link>

        {/* AI */}
        <Link to="/ai/dashboard" className="text-purple-600 hover:underline">AI Dashboard</Link>

        {/* ANALYTICS */}
        <Link to="/analytics/dashboard" className="text-purple-600 hover:underline">Analytics Dashboard</Link>


        {/* Feedback */}
        <Link to="/feedback/dashboard" className="text-purple-600 hover:underline">Feedback Dashboard</Link>

        {/* Manager */}
        <Link to="/manager/dashboard" className="text-purple-600 hover:underline">Manager Dashboard</Link>

      </nav>

      {/* Routes */}
      <Routes>
        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Common Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/activity-logs" element={<ActivityLogs />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<UserManagement />} />
        <Route path="/admin/leads" element={<AdminLeads />} />
        <Route path="/admin/ai-script" element={<AIScriptBuilder />} />
        <Route path="/admin/ai-call-config" element={<AICallConfig />} />
        <Route path="/admin/feedback" element={<AdminFeedback />} />
        <Route path="/admin/analytics" element={<AdminAnalytics />} />
        <Route path="/admin/settings" element={<AdminSettings />} />

        {/* 🎧 Agent Routes */}
        <Route path="/agent/dashboard" element={<AgentDashboard />} />
      <Route path="/agent/call-history" element={<AgentCallHistory />} />
      <Route path="/agent/feedback" element={<AgentFeedback />} />
      <Route path="/agent/call-summary" element={<AgentCallSummary />} />
      <Route path="/agent/call-interface" element={<AgentCallInterface />} />
      <Route path="/agent/leads" element={<AgentLeads />} />
      <Route path="/agent/notifications" element={<AgentNotifications />} />

      </Routes>
    </Router>
  );
}

export default App;

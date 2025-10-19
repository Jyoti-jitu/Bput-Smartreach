


import Login from './pages/Auth/Login'




import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Register from './pages/Auth/Register';
import ResetPassword from './pages/Auth/ResetPassword';
import ForgotPassword from './pages/Auth/ForgotPassword';

function App() {
  return (
    <Router>
      <nav className="p-4 bg-gray-100 flex gap-4">
        <Link to="/login" className="text-blue-500 hover:underline">Home</Link>
        <Link to="/register" className="text-blue-500 hover:underline">Register</Link>
        <Link to="/forgot-password" className="text-blue-500 hover:underline">Forgot Password</Link>
        <Link to="/reset-password" className="text-blue-500 hover:underline">Reset Password</Link>
      </nav>

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      </Routes>
    </Router>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import DashboardLayout from './components/DashboardLayout';
import AdminLayout from './components/AdminLayout'; // <-- IMPORT ADMIN LAYOUT

// User Pages
import Login from './pages/Login';
import SignUp from './pages/SignUp';
import Dashboard from './pages/Dashboard';
import Practice from './pages/Practice';
import Compete from './pages/Compete';
import Leaderboard from './pages/Leaderboard';
import Submissions from './pages/Submissions';
import Profile from './pages/Profile';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard'; // <-- IMPORT ADMIN PAGES
import AdminProblems from './pages/admin/AdminProblems';
import AdminUsers from './pages/admin/AdminUsers';


function App() {
  return (
    <Router>
      <Routes>
        {/* User Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/" element={<Navigate to="/login" />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/compete" element={<Compete />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/submissions" element={<Submissions />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        
        {/* 👇 ADMIN SECTION ROUTES 👇 */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} /> {/* Default admin route */}
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="problems" element={<AdminProblems />} />
          <Route path="users" element={<AdminUsers />} />
        </Route>

      </Routes>
    </Router>
  );
}

export default App;
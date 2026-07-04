import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import FlatOwnerManagement from './pages/admin/FlatOwnerManagement';
import MaintenanceManagement from './pages/admin/MaintenanceManagement';
import EventManagement from './pages/admin/EventManagement';
import MeetingManagement from './pages/admin/MeetingManagement';
import ComplaintManagement from './pages/admin/ComplaintManagement';
import NoticeManagement from './pages/admin/NoticeManagement';
import OwnerLogin from './pages/owner/OwnerLogin';
import OwnerDashboard from './pages/owner/OwnerDashboard';
import OwnerProfile from './pages/owner/OwnerProfile';
import OwnerBills from './pages/owner/OwnerBills';
import OwnerEvents from './pages/owner/OwnerEvents';
import OwnerMeetings from './pages/owner/OwnerMeetings';
import OwnerComplaints from './pages/owner/OwnerComplaints';
import OwnerGatePass from './pages/owner/OwnerGatePass';
import GuardLogin from './pages/guard/GuardLogin';
import GuardDashboard from './pages/guard/GuardDashboard';
import GuardGatePass from './pages/guard/GuardGatePass';
import GuardManagement from './pages/admin/GuardManagement';
import GatePassManagement from './pages/admin/GatePassManagement';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/owner/login" element={<OwnerLogin />} />
        <Route path="/guard/login" element={<GuardLogin />} />

        <Route path="/admin/dashboard" element={
          <ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>
        } />
        <Route path="/admin/flat-owners" element={
          <ProtectedRoute role="ADMIN"><FlatOwnerManagement /></ProtectedRoute>
        } />
        <Route path="/admin/bills" element={
          <ProtectedRoute role="ADMIN"><MaintenanceManagement /></ProtectedRoute>
        } />
        <Route path="/admin/events" element={
          <ProtectedRoute role="ADMIN"><EventManagement /></ProtectedRoute>
        } />
        <Route path="/admin/meetings" element={
          <ProtectedRoute role="ADMIN"><MeetingManagement /></ProtectedRoute>
        } />
        <Route path="/admin/complaints" element={
          <ProtectedRoute role="ADMIN"><ComplaintManagement /></ProtectedRoute>
        } />
        <Route path="/admin/notices" element={
          <ProtectedRoute role="ADMIN"><NoticeManagement /></ProtectedRoute>
        } />
        <Route path="/admin/guards" element={
          <ProtectedRoute role="ADMIN"><GuardManagement /></ProtectedRoute>
        } />
        <Route path="/admin/gate-passes" element={
          <ProtectedRoute role="ADMIN"><GatePassManagement /></ProtectedRoute>
        } />

        <Route path="/guard/dashboard" element={
          <ProtectedRoute role="GUARD"><GuardDashboard /></ProtectedRoute>
        } />
        <Route path="/guard/gate-pass" element={
          <ProtectedRoute role="GUARD"><GuardGatePass /></ProtectedRoute>
        } />

        <Route path="/owner/dashboard" element={
          <ProtectedRoute role="OWNER"><OwnerDashboard /></ProtectedRoute>
        } />
        <Route path="/owner/profile" element={
          <ProtectedRoute role="OWNER"><OwnerProfile /></ProtectedRoute>
        } />
        <Route path="/owner/bills" element={
          <ProtectedRoute role="OWNER"><OwnerBills /></ProtectedRoute>
        } />
        <Route path="/owner/events" element={
          <ProtectedRoute role="OWNER"><OwnerEvents /></ProtectedRoute>
        } />
        <Route path="/owner/meetings" element={
          <ProtectedRoute role="OWNER"><OwnerMeetings /></ProtectedRoute>
        } />
        <Route path="/owner/complaints" element={
          <ProtectedRoute role="OWNER"><OwnerComplaints /></ProtectedRoute>
        } />
        <Route path="/owner/gate-pass" element={
          <ProtectedRoute role="OWNER"><OwnerGatePass /></ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

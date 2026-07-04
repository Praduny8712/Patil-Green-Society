import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../../components/AdminLayout';
import { apiFetch } from '../../utils/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({ owners: 0, bills: 0, complaints: 0, events: 0 });

  useEffect(() => {
    Promise.all([
      apiFetch('/api/admin/flat-owners?size=1'),
      apiFetch('/api/admin/bills?size=1'),
      apiFetch('/api/admin/complaints?size=1'),
      apiFetch('/api/admin/events'),
    ]).then(([owners, bills, complaints, events]) => {
      setStats({
        owners: owners.data.totalElements || 0,
        bills: bills.data.totalElements || 0,
        complaints: complaints.data.totalElements || 0,
        events: events.data?.length || 0,
      });
    }).catch(() => {});
  }, []);

  const quickLinks = [
    { path: '/admin/flat-owners', icon: '🏠', label: 'Manage Flat Owners', desc: 'Add, edit, and manage residents' },
    { path: '/admin/bills', icon: '💰', label: 'Maintenance Bills', desc: 'Create and track maintenance payments' },
    { path: '/admin/events', icon: '🎉', label: 'Society Events', desc: 'Organize community events' },
    { path: '/admin/meetings', icon: '📅', label: 'Meetings', desc: 'Schedule society meetings' },
    { path: '/admin/complaints', icon: '📝', label: 'Complaints', desc: 'Review resident complaints' },
    { path: '/admin/notices', icon: '📢', label: 'Notices', desc: 'Post society announcements' },
  ];

  return (
    <AdminLayout title="Dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">🏠</div>
          <div className="stat-value">{stats.owners}</div>
          <div className="stat-label">Flat Owners</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-value">{stats.bills}</div>
          <div className="stat-label">Maintenance Bills</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-value">{stats.complaints}</div>
          <div className="stat-label">Complaints</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎉</div>
          <div className="stat-value">{stats.events}</div>
          <div className="stat-label">Events</div>
        </div>
      </div>

      <h2 style={{ marginBottom: 20, fontFamily: 'var(--font-heading)' }}>Quick Actions</h2>
      <div className="about-grid">
        {quickLinks.map((link) => (
          <Link key={link.path} to={link.path} className="about-card" style={{ textDecoration: 'none' }}>
            <div className="icon">{link.icon}</div>
            <h3>{link.label}</h3>
            <p>{link.desc}</p>
          </Link>
        ))}
      </div>
    </AdminLayout>
  );
}

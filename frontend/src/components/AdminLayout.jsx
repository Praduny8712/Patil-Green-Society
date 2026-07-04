import { Link, useNavigate } from 'react-router-dom';
import { clearAuth, getAuth } from '../utils/auth';
import '../css/layout.css';

export default function AdminLayout({ children, title }) {
  const navigate = useNavigate();
  const auth = getAuth();

  const handleLogout = () => {
    clearAuth();
    navigate('/admin/login');
  };

  const navItems = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/admin/flat-owners', label: 'Flat Owners', icon: '🏠' },
    { path: '/admin/bills', label: 'Maintenance Bills', icon: '💰' },
    { path: '/admin/events', label: 'Events', icon: '🎉' },
    { path: '/admin/meetings', label: 'Meetings', icon: '📅' },
    { path: '/admin/complaints', label: 'Complaints', icon: '📝' },
    { path: '/admin/notices', label: 'Notices', icon: '📢' },
    { path: '/admin/guards', label: 'Guards', icon: '🛡️' },
    { path: '/admin/gate-passes', label: 'Gate Pass', icon: '🚪' },
  ];

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>Patil Green</h2>
          <span>Admin Panel</span>
        </div>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} className="sidebar-link">
              <span>{item.icon}</span> {item.label}
            </Link>
          ))}
        </nav>
        <div className="sidebar-footer">
          <Link to="/" className="sidebar-link">🏡 Homepage</Link>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-header">
          <h1>{title}</h1>
          <div className="user-info">Welcome, {auth.userName}</div>
        </header>
        <div className="dashboard-content">{children}</div>
      </main>
    </div>
  );
}

import { Link, useNavigate } from 'react-router-dom';
import { clearAuth, getAuth } from '../utils/auth';
import '../css/layout.css';

export default function OwnerLayout({ children, title }) {
  const navigate = useNavigate();
  const auth = getAuth();

  const handleLogout = () => {
    clearAuth();
    navigate('/owner/login');
  };

  const navItems = [
    { path: '/owner/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/owner/profile', label: 'Profile', icon: '👤' },
    { path: '/owner/bills', label: 'Bills', icon: '💰' },
    { path: '/owner/events', label: 'Events', icon: '🎉' },
    { path: '/owner/meetings', label: 'Meetings', icon: '📅' },
    { path: '/owner/complaints', label: 'Complaints', icon: '📝' },
    { path: '/owner/gate-pass', label: 'Gate Pass', icon: '🚪' },
  ];

  return (
    <div className="dashboard-layout">
      <aside className="sidebar owner-sidebar">
        <div className="sidebar-brand">
          <h2>Patil Green</h2>
          <span>Owner Portal</span>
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
          <div className="user-info">{auth.userName} ({auth.loginId})</div>
        </header>
        <div className="dashboard-content">{children}</div>
      </main>
    </div>
  );
}

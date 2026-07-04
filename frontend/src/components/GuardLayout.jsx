import { Link, useNavigate } from 'react-router-dom';
import { clearAuth, getAuth } from '../utils/auth';
import '../css/layout.css';

export default function GuardLayout({ children, title }) {
  const navigate = useNavigate();
  const auth = getAuth();

  const handleLogout = () => {
    clearAuth();
    navigate('/guard/login');
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar" style={{ background: '#1d3557' }}>
        <div className="sidebar-brand">
          <h2>Patil Green</h2>
          <span>Guard Portal</span>
        </div>
        <nav className="sidebar-nav">
          <Link to="/guard/dashboard" className="sidebar-link">🛡️ Dashboard</Link>
          <Link to="/guard/gate-pass" className="sidebar-link">🚪 Gate Pass</Link>
        </nav>
        <div className="sidebar-footer">
          <Link to="/" className="sidebar-link">🏡 Homepage</Link>
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </aside>
      <main className="dashboard-main">
        <header className="dashboard-header">
          <h1>{title}</h1>
          <div className="user-info">{auth.userName}</div>
        </header>
        <div className="dashboard-content">{children}</div>
      </main>
    </div>
  );
}

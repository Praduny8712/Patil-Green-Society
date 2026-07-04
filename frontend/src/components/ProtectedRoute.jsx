import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';

export default function ProtectedRoute({ children, role }) {
  if (!isAuthenticated(role)) {
    const loginPaths = { ADMIN: '/admin/login', OWNER: '/owner/login', GUARD: '/guard/login' };
    return <Navigate to={loginPaths[role] || '/'} replace />;
  }
  return children;
}

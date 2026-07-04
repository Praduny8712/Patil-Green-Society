export function saveAuth(authData) {
  localStorage.setItem('token', authData.token);
  localStorage.setItem('role', authData.role);
  localStorage.setItem('userId', authData.id);
  localStorage.setItem('userName', authData.name);
  localStorage.setItem('loginId', authData.loginId || '');
}

export function clearAuth() {
  localStorage.removeItem('token');
  localStorage.removeItem('role');
  localStorage.removeItem('userId');
  localStorage.removeItem('userName');
  localStorage.removeItem('loginId');
}

export function getAuth() {
  return {
    token: localStorage.getItem('token'),
    role: localStorage.getItem('role'),
    userId: localStorage.getItem('userId'),
    userName: localStorage.getItem('userName'),
    loginId: localStorage.getItem('loginId'),
  };
}

export function isAuthenticated(role) {
  const auth = getAuth();
  return auth.token && (!role || auth.role === role);
}

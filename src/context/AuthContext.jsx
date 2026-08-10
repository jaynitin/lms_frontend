import { createContext, useContext, useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);       // { username, role } or null
  const [loading, setLoading] = useState(true);  // true while checking session

  // On app load, ask backend if a valid session cookie exists
  useEffect(() => {
    checkSession();
  }, []);

  async function checkSession() {
    try {
      const res = await axiosClient.get('/auth/me'); // backend returns current user or 401
      setUser(res.data);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  async function login(username, password) {
    const res = await axiosClient.post('/auth/login', { username, password });
    // backend sets the session cookie automatically via Set-Cookie header
    setUser(res.data); // e.g. { username: 'jay', role: 'INSTRUCTOR' }
    return res.data;
  }

  async function logout() {
    await axiosClient.post('/auth/logout');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
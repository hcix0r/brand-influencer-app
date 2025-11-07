import React, { createContext, useContext, useEffect, useState, useMemo } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import api from './api';

import Landing from './pages/Landing';
import AuthBrand from './pages/AuthBrand';
import AuthInfluencer from './pages/AuthInfluencer';
import BrandDashboard from './pages/BrandDashboard';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    (async () => {
      try {
        const { data } = await api.get('/me');
        if (isMounted) setUser(data);
      } catch {
        if (isMounted) setUser(null);
      } finally {
        if (isMounted) setLoading(false);
      }
    })();
    return () => { isMounted = false; };
  }, []);

  const value = useMemo(() => ({ user, setUser, loading }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/brand/auth" element={<AuthBrand />} />
        <Route path="/influencer/auth" element={<AuthInfluencer />} />
        <Route
          path="/brand/dashboard"
          element={
            <ProtectedRoute redirectTo="/brand/auth">
              <Layout>
                <BrandDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}

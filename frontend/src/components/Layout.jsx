import React from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useAuth } from '../App';

export default function Layout({ children }) {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();

  const onLogout = async () => {
    try { await api.post('/auth/logout'); } catch {}
    setUser(null);
    navigate('/');
  };

  return (
    <div className="min-h-screen">
      <header className="border-b border-white/70 bg-white/70 backdrop-blur">
        <div className="container-app py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-indigo-600 text-white grid place-items-center font-bold">BI</div>
            <div className="text-lg font-semibold tracking-tight">Brand ↔ Influencer</div>
          </div>
          <div className="flex items-center gap-3">
            {user ? (
              <div className="hidden sm:flex items-center gap-3">
                {user.avatar ? (
                  <img src={user.avatar} alt="" className="h-9 w-9 rounded-full ring-2 ring-white/80" />
                ) : (
                  <div className="h-9 w-9 rounded-full bg-gray-200 grid place-items-center text-gray-600">
                    {user.name?.[0]?.toUpperCase() || 'U'}
                  </div>
                )}
                <div className="text-sm">
                  <div className="font-medium leading-tight">{user.name || 'User'}</div>
                  <div className="text-gray-500 text-xs">{user.email}</div>
                </div>
              </div>
            ) : null}
            <button onClick={onLogout} className="btn btn-ghost">Logout</button>
          </div>
        </div>
      </header>

      <main className="container-app py-6">{children}</main>
    </div>
  );
}

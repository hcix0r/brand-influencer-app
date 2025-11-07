import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../App';

export default function ProtectedRoute({ children, redirectTo = '/brand/auth' }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="container-app py-24">
        <div className="card p-8 grid gap-4 place-items-center">
          <div className="h-10 w-10 rounded-full border-4 border-indigo-200 border-t-indigo-600 animate-spin" />
          <div className="text-gray-600">Loading your session…</div>
        </div>
      </div>
    );
  }
  if (!user) return <Navigate to={redirectTo} replace />;
  return children;
}

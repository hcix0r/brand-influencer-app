import React from 'react';
import { BACKEND_URL } from '../api';

export default function AuthInfluencer() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-white px-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-2">Influencer Login</h2>
        <p className="text-sm text-gray-500 text-center mb-8">
          Join the Brandifluence creator network and collaborate with top brands.
        </p>

        <div className="space-y-3">
          <input
            className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-200"
            placeholder="Email"
          />
          <input
            className="w-full border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-200"
            type="password"
            placeholder="Password"
          />
          <button className="w-full btn btn-outline btn-pill py-2">Sign in</button>
        </div>

        <div className="my-6 text-center text-gray-400 relative">
          <span className="absolute inset-x-0 top-1/2 border-t border-gray-200" />
          <span className="relative bg-white px-3 text-sm">or</span>
        </div>

        {/* ✅ Role-based Google login for influencers */}
        <button
          onClick={() => {
            window.location.href = `${BACKEND_URL}/auth/google?role=influencer`;
          }}
          className="w-full btn btn-gradient btn-pill btn-lg"
        >
          Continue with Google
        </button>

        <p className="text-xs text-center text-gray-500 mt-6">
          By continuing, you agree to Brandifluence’s Terms and Privacy Policy.
        </p>
      </div>
    </div>
  );
}

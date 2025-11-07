import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import mongoose from 'mongoose';
import User from './models/User.mjs';

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3001';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;

if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
  console.warn('[auth] GOOGLE_CLIENT_ID/GOOGLE_CLIENT_SECRET not set. Google OAuth will fail.');
}
console.log('[auth] Using Google Client ID:', GOOGLE_CLIENT_ID || '(missing)');
console.log('[auth] Using callbackURL:', `${BACKEND_URL}/auth/google/callback`);

// In-memory users fallback
const memoryUsers = new Map();

function mongoReady() {
  return mongoose.connection && (mongoose.connection.readyState === 1 || mongoose.connection.readyState === 2);
}

passport.serializeUser((user, done) => {
  done(null, { id: user.id || user._id?.toString(), provider: user.provider || 'google' });
});

passport.deserializeUser(async (payload, done) => {
  try {
    const { id } = payload || {};
    if (mongoReady()) {
      const user = await User.findById(id).lean().exec();
      return done(null, user || null);
    } else {
      return done(null, memoryUsers.get(id) || null);
    }
  } catch (err) {
    done(err);
  }
});

passport.use(new GoogleStrategy(
  {
    clientID: GOOGLE_CLIENT_ID || 'MISSING',
    clientSecret: GOOGLE_CLIENT_SECRET || 'MISSING',
    // Hardcode local dev callback to avoid env drift
    callbackURL: `${BACKEND_URL}/auth/google/callback`,
    passReqToCallback: true,
  },
  async (_req, _accessToken, _refreshToken, profile, done) => {
    try {
      const googleId = profile.id;
      const email = profile.emails?.[0]?.value || '';
      const name = profile.displayName || '';
      const avatar = profile.photos?.[0]?.value || '';

      if (mongoReady()) {
        let user = await User.findOne({ googleId }).exec();
        if (!user) {
          user = await User.create({ googleId, email, name, avatar, provider: 'google' });
        } else {
          user.email = email; user.name = name; user.avatar = avatar;
          await user.save();
        }
        return done(null, user);
      } else {
        let user = Array.from(memoryUsers.values()).find(u => u.googleId === googleId);
        if (!user) {
          const id = `mem_${googleId}`;
          user = { id, googleId, email, name, avatar, provider: 'google' };
          memoryUsers.set(id, user);
        } else {
          user.email = email; user.name = name; user.avatar = avatar;
          memoryUsers.set(user.id, user);
        }
        return done(null, user);
      }
    } catch (err) {
      done(err);
    }
  }
));

export default passport;

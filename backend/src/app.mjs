import 'dotenv/config.js';
import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import session from 'express-session';
import passport from 'passport';
import mongoose from 'mongoose';

import './passport.mjs';
import authRoutes from './routes/auth.mjs';
import meRoutes from './routes/me.mjs';
import brandRoutes from './routes/brand.mjs';

const app = express();

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';
const SESSION_SECRET = process.env.SESSION_SECRET || 'dev_secret';
const MONGODB_URI = process.env.MONGODB_URI || '';
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3001';

app.use(morgan('dev'));
app.use(express.json());

app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
}));

app.set('trust proxy', 1);

app.use(session({
  name: 'sid',
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: false, // set true for HTTPS prod
    maxAge: 1000 * 60 * 60 * 24 * 7,
  },
}));

app.use(passport.initialize());
app.use(passport.session());

// Health
app.get('/health', (_req, res) => res.json({ ok: true }));

// Debug: verify env + callback
app.get('/_debug/auth', (_req, res) => {
  res.json({
    BACKEND_URL,
    FRONTEND_URL,
    hasGoogleClientId: Boolean(process.env.GOOGLE_CLIENT_ID),
    hasGoogleClientSecret: Boolean(process.env.GOOGLE_CLIENT_SECRET),
    callbackURL: `${BACKEND_URL}/auth/google/callback`,
  });
});

// Routes
app.use('/auth', authRoutes);
app.use(meRoutes);
app.use('/brand', brandRoutes);

// Optional MongoDB
(async () => {
  if (!MONGODB_URI) {
    console.log('[backend] MONGODB_URI missing — continuing with in-memory user store');
    return;
  }
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('[backend] Connected to MongoDB');
  } catch (err) {
    console.warn('[backend] Mongo connection failed, falling back to in-memory user store:', err.message);
  }
})();

export default app;

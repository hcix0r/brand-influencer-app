import { Router } from 'express';
import passport from 'passport';

const router = Router();
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

/**
 * STEP 1 — Start Google OAuth
 * Accepts ?role=brand or ?role=influencer
 */
router.get('/google', (req, res, next) => {
  const role = (req.query.role === 'influencer') ? 'influencer' : 'brand';
  // Store in session so we can access during callback
  req.session.requestedRole = role;

  passport.authenticate('google', {
    scope: ['profile', 'email'],
    prompt: 'select_account',
    state: role, // also passed as a backup
  })(req, res, next);
});

/**
 * STEP 2 — Handle Google OAuth callback
 * After successful login, redirect based on role
 */
router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: `${FRONTEND_URL}/brand/auth` }),
  (req, res) => {
    // If session has a requested role, use it; otherwise fall back to user role
    const role = req.session.requestedRole || req.user?.role || 'brand';

    // Optional: clear it now
    delete req.session.requestedRole;

    // Redirect based on role
    if (role === 'influencer') {
      return res.redirect(`${FRONTEND_URL}/influencer/dashboard`);
    }
    return res.redirect(`${FRONTEND_URL}/brand/dashboard`);
  }
);

/**
 * STEP 3 — Logout (clear session)
 */
router.post('/logout', (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    req.session.destroy(() => {
      res.clearCookie('sid');
      res.json({ ok: true });
    });
  });
});

/**
 * Optional — For debugging (view session & user)
 */
router.get('/_debug/session', (req, res) => {
  res.json({
    session: req.session,
    user: req.user || null,
  });
});

export default router;

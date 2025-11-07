import { Router } from 'express';
import { overview, campaigns, influencers } from '../utils/mocks.mjs';

const router = Router();

function requireAuth(req, res, next) {
  if (req.user) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

router.get('/overview', requireAuth, (_req, res) => {
  res.json(overview);
});

router.get('/campaigns', requireAuth, (_req, res) => {
  res.json(campaigns);
});

router.get('/influencers', requireAuth, (_req, res) => {
  res.json(influencers);
});

export default router;

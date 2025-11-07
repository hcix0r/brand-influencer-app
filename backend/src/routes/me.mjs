import { Router } from 'express';

const router = Router();

router.get('/me', (req, res) => {
  if (req.user) {
    const { _id, id, email, name, avatar, provider } = req.user;
    return res.json({ id: id || _id, email, name, avatar, provider });
  }
  return res.status(401).json({ error: 'Not authenticated' });
});

export default router;

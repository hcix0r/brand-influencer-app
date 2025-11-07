import app from './app.mjs';

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`[backend] listening on http://localhost:${PORT}`);
});

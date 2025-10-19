const express = require('express');
const app = express();
const PORT = 3000;

// -----------------------------
// 1️⃣ Logging Middleware
// -----------------------------
app.use((req, res, next) => {
  const time = new Date().toISOString();
  console.log(`[${time}] ${req.method} ${req.url}`);
  next(); // continue to next middleware or route
});

// -----------------------------
// 2️⃣ Authentication Middleware
// -----------------------------
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization']; // Get header

  if (!authHeader) {
    return res.status(401).json({ message: 'Authorization header missing or incorrect' });
  }

  const token = authHeader.split(' ')[1]; // "Bearer mysecrettoken" → "mysecrettoken"

  if (token !== 'mysecrettoken') {
    return res.status(403).json({ message: 'Invalid token' });
  }

  next(); // Token is valid → continue
}

// -----------------------------
// 3️⃣ Routes
// -----------------------------

// Public route (no authentication)
app.get('/public', (req, res) => {
  res.status(200).send('This is a public route. No authentication required.');
});

// Protected route (requires token)
app.get('/protected', authenticateToken, (req, res) => {
  res.status(200).send('You have accessed a protected route with a valid Bearer token!');
});

// -----------------------------
// 4️⃣ Start the server
// -----------------------------
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

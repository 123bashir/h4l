const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const mysql = require('mysql2/promise');
const cookieParser = require('cookie-parser');
const path = require('path');
const cors = require('cors');


const app = express();
app.use(helmet());
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: true,
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

// MySQL pool
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Candd4611@',
  database:  'h4l',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';
const JWT_EXPIRES = '7d'; // or shorter for production

// Helper: create JWT cookie
function setAuthCookie(res, payload) {
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES });
  const isProd = process.env.NODE_ENV === 'production';
  res.cookie('h4l_auth', token, {
    httpOnly: true,
    secure: isProd,
    sameSite: 'Strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });
}

// Middleware to protect routes
async function authenticate(req, res, next) {
  try {
    const token = req.cookies?.h4l_auth || (req.header('Authorization') || '').replace('Bearer ', '');
    if (!token) return res.status(401).json({ error: 'Unauthorized' });
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid session' });
  }
}

// Register
app.post('/api/register',
  // validations
  body('name').isLength({ min: 2, max: 100 }).trim().escape(),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, email, password } = req.body;
    console.log(req.body)
    try {
      const conn = await pool.getConnection();
      try {
        // check existing
        const [rows] = await conn.execute('SELECT id FROM users WHERE email = ?', [email]);
        if (rows.length) {
          conn.release();
          return res.status(409).json({ error: 'Email already registered' });
        }
        const salt = await bcrypt.genSalt(12);
        const hashed = await bcrypt.hash(password, salt);
        const [result] = await conn.execute(
          'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
          [name, email, hashed]
        );
        const userId = result.insertId;
        setAuthCookie(res, { id: userId, email });
        conn.release();
        return res.status(201).json({ message: 'Registered', user: { id: userId, name, email } });
      } catch (err) {
        conn.release();
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Connection error' });
    }
  });

// Login
app.post('/api/login',
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 1 }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;
    try {
      const conn = await pool.getConnection();
      try {
        const [rows] = await conn.execute('SELECT id, name, password FROM users WHERE email = ?', [email]);
        conn.release();
        if (!rows.length) return res.status(401).json({ error: 'Invalid credentials' });

        const user = rows[0];
        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ error: 'Invalid credentials' });

        setAuthCookie(res, { id: user.id, email });
        return res.json({ message: 'Logged in', user: { id: user.id, name: user.name, email } });
      } catch (err) {
        conn.release();
        console.error(err);
        return res.status(500).json({ error: 'Database error' });
      }
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: 'Connection error' });
    }
  });

// Check session
app.get('/api/check-session', authenticate, (req, res) => {
  res.json({ ok: true, user: req.user });
});

// Logout
app.post('/api/logout', (req, res) => {
  res.clearCookie('h4l_auth');
  res.json({ message: 'Logged out' });
});

// Serve static frontend (H4L folder at project root)
app.use(express.static(path.join(__dirname, '..', 'H4L')));

// Fallback to index.html for SPA-like navigation
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'H4L', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
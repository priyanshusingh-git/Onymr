const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const store = require('../config/db');
const { query } = require('../config/postgres');
const router = express.Router();

const ADJECTIVES = ['Cosmic', 'Quantum', 'Mystic', 'Silent', 'Shadow', 'Neon', 'Crystal', 'Lunar', 'Solar', 'Astral', 'Clever', 'Swift', 'Bright', 'Bold', 'Calm', 'Keen', 'Hyper', 'Zenith', 'Echo', 'Velvet'];
const NOUNS = ['Phoenix', 'Panda', 'Tiger', 'Eagle', 'Wolf', 'Fox', 'Owl', 'Hawk', 'Dolphin', 'Falcon', 'Lynx', 'Raven', 'Coder', 'Wizard', 'Knight', 'Ninja', 'Scholar', 'Voyager', 'Nomad', 'Architect'];
const EMOJIS = ['🦊', '🐼', '🦉', '🐺', '🦅', '🐬', '🦁', '🐯', '🦋', '🌟', '🔥', '⚡', '🌙', '🎯', '💎', '🧠', '🚀', '🔮', '✨', '🪐'];
const COLORS = ['#06b6d4', '#8b5cf6', '#10b981', '#ec4899', '#f59e0b', '#6366f1', '#14b8a6', '#f43f5e', '#3b82f6', '#84cc16'];

function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function generateRandomAliasAndAvatar() {
  const alias = `${randomFrom(ADJECTIVES)}${randomFrom(NOUNS)}${Math.floor(10 + Math.random() * 90)}`;
  const avatar = { emoji: randomFrom(EMOJIS), color: randomFrom(COLORS) };
  return { alias, avatar };
}

function formatDbUser(row) {
  let avatar = { emoji: '🦊', color: '#06b6d4' };
  try {
    if (row.avatar) {
      avatar = typeof row.avatar === 'string' ? JSON.parse(row.avatar) : row.avatar;
    }
  } catch (e) {
    // keep fallback
  }

  let interests = [];
  try {
    if (row.interests) {
      interests = typeof row.interests === 'string' ? JSON.parse(row.interests) : row.interests;
    }
  } catch (e) {
    // keep fallback
  }

  const alias = row.alias || row.username || 'AnonymousStudent';

  return {
    id: row.id,
    name: row.name || '',
    email: row.email || '',
    nickname: alias,
    alias: alias,
    avatar,
    mood: row.mood || null,
    interests: Array.isArray(interests) ? interests : [],
    mentalState: row.mental_state || null,
    reputation: row.reputation || 0,
    isAnonymous: false,
    studyStreak: row.study_streak || 0,
    totalFocusMinutes: row.total_focus_minutes || 0,
    doubtsResolved: row.doubts_resolved || 0,
    battlesWon: row.battles_won || 0,
    createdAt: row.created_at || new Date().toISOString(),
    hasAccount: true,
  };
}

// GET /api/auth/generate-alias - Generate a fresh random alias & avatar
router.get('/generate-alias', (req, res) => {
  res.json(generateRandomAliasAndAvatar());
});

// POST /api/auth/register - Create full student account with saved data in Neon PostgreSQL
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, alias, avatar } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }

    const cleanEmail = email.toLowerCase().trim();

    // Check if user already exists
    const existing = await query('SELECT id FROM users WHERE LOWER(email) = $1', [cleanEmail]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ message: 'An account with this email already exists' });
    }

    const generated = generateRandomAliasAndAvatar();
    const studentAlias = (alias && alias.trim()) || generated.alias;
    const studentAvatar = avatar || generated.avatar;

    const passwordHash = await bcrypt.hash(password, 10);
    const id = uuidv4();

    const insertResult = await query(
      `INSERT INTO users (id, name, email, password_hash, alias, username, avatar, is_anonymous, reputation, study_streak, total_focus_minutes, doubts_resolved, battles_won)
       VALUES ($1, $2, $3, $4, $5, $6, $7, false, 25, 1, 0, 0, 0)
       RETURNING *`,
      [id, name.trim(), cleanEmail, passwordHash, studentAlias, studentAlias, JSON.stringify(studentAvatar)]
    );

    const user = formatDbUser(insertResult.rows[0]);
    store.sessions.set(id, user);

    const token = jwt.sign(
      { id, email: cleanEmail, isStudent: true },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    res.status(201).json({ token, user, message: 'Student account created successfully' });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Failed to create student account', error: err.message });
  }
});

// POST /api/auth/login - Log in with student credentials
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const cleanEmail = email.toLowerCase().trim();
    const result = await query('SELECT * FROM users WHERE LOWER(email) = $1', [cleanEmail]);

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const userRow = result.rows[0];
    if (!userRow.password_hash) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, userRow.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const user = formatDbUser(userRow);
    store.sessions.set(user.id, user);

    const token = jwt.sign(
      { id: user.id, email: cleanEmail, isStudent: true },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    res.json({ token, user, message: 'Welcome back, ' + user.name });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Failed to log in', error: err.message });
  }
});

// GET /api/auth/me - Get current authenticated user profile
router.get('/me', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No authorization token provided' });
    }

    const token = authHeader.split(' ')[1];
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    } catch (e) {
      return res.status(401).json({ message: 'Invalid or expired token' });
    }

    // Try finding in Neon PostgreSQL
    try {
      const result = await query('SELECT * FROM users WHERE id = $1', [decoded.id]);
      if (result.rows.length > 0) {
        const user = formatDbUser(result.rows[0]);
        store.sessions.set(user.id, user);
        return res.json({ user });
      }
    } catch (dbErr) {
      console.warn('DB query error in /me:', dbErr.message);
    }

    // Fallback to in-memory session (for anonymous sessions)
    const session = store.sessions.get(decoded.id);
    if (session) {
      return res.json({ user: session });
    }

    res.status(404).json({ message: 'User not found' });
  } catch (err) {
    console.error('/me endpoint error:', err);
    res.status(500).json({ message: 'Error retrieving user profile' });
  }
});

// PUT /api/auth/profile - Update student's profile (alias, avatar, mood, interests)
router.put('/profile', async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    const { alias, avatar, mood, interests, mentalState, name } = req.body;

    const result = await query(
      `UPDATE users
       SET alias = COALESCE($1, alias),
           username = COALESCE($1, username),
           avatar = COALESCE($2, avatar),
           mood = COALESCE($3, mood),
           interests = COALESCE($4, interests),
           mental_state = COALESCE($5, mental_state),
           name = COALESCE($6, name)
       WHERE id = $7
       RETURNING *`,
      [
        alias ? alias.trim() : null,
        avatar ? JSON.stringify(avatar) : null,
        mood || null,
        interests ? JSON.stringify(interests) : null,
        mentalState || null,
        name ? name.trim() : null,
        decoded.id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    const updatedUser = formatDbUser(result.rows[0]);
    store.sessions.set(updatedUser.id, updatedUser);

    res.json({ user: updatedUser, message: 'Student profile updated successfully' });
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ message: 'Failed to update profile', error: err.message });
  }
});

// POST /api/auth/anonymous - Create anonymous guest session (keep launch anonymous intact)
router.post('/anonymous', (req, res) => {
  const id = uuidv4();
  const generated = generateRandomAliasAndAvatar();

  const session = {
    id,
    nickname: generated.alias,
    alias: generated.alias,
    avatar: generated.avatar,
    mood: null,
    interests: [],
    mentalState: null,
    reputation: 0,
    isAnonymous: true,
    studyStreak: 0,
    totalFocusMinutes: 0,
    doubtsResolved: 0,
    battlesWon: 0,
    createdAt: new Date().toISOString(),
    hasAccount: false,
  };

  store.sessions.set(id, session);
  const token = jwt.sign({ id, isAnonymous: true }, process.env.JWT_SECRET || 'secret', { expiresIn: '24h' });

  res.json({ token, user: session });
});

// POST /api/auth/set-vibe - Set mood/interests/mental state
router.post('/set-vibe', async (req, res) => {
  const { userId, mood, interests, mentalState } = req.body;

  // Update in memory
  let session = store.sessions.get(userId);
  if (session) {
    session.mood = mood;
    session.interests = interests;
    session.mentalState = mentalState;
    store.sessions.set(userId, session);
  }

  // Update in Neon DB if it exists
  try {
    const result = await query(
      `UPDATE users
       SET mood = $1, interests = $2, mental_state = $3
       WHERE id = $4
       RETURNING *`,
      [mood, JSON.stringify(interests || []), mentalState, userId]
    );
    if (result.rows.length > 0) {
      session = formatDbUser(result.rows[0]);
    }
  } catch (e) {
    // ignore if not in DB
  }

  if (!session) return res.status(404).json({ message: 'Session not found' });

  res.json({ user: session });
});

// GET /api/auth/match - Find matching students
router.get('/match', (req, res) => {
  const { mood, interests } = req.query;
  const interestList = interests ? interests.split(',') : [];
  const matches = [];

  store.sessions.forEach((session) => {
    let score = 0;
    if (session.mood === mood) score += 3;
    const overlap = (session.interests || []).filter(i => interestList.includes(i)).length;
    score += overlap * 2;
    if (score > 0) matches.push({ ...session, matchScore: score });
  });

  matches.sort((a, b) => b.matchScore - a.matchScore);
  res.json({ matches: matches.slice(0, 20) });
});

module.exports = router;

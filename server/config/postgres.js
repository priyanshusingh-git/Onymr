const { Pool } = require('pg');
const dns = require('dns');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config({ path: path.resolve(__dirname, '../.env') });
dotenv.config(); // fallback to current working directory if any

// Reliable DNS resolution fallback for cloud database endpoints
const resolver = new dns.Resolver();
resolver.setServers(['8.8.8.8', '1.1.1.1']);

const origLookup = dns.lookup;
dns.lookup = function (hostname, options, callback) {
  if (typeof options === 'function') {
    callback = options;
    options = {};
  }
  if (options && options.all) {
    origLookup(hostname, options, (err, addresses) => {
      if (!err && addresses && addresses.length > 0) return callback(null, addresses);
      resolver.resolve4(hostname, (rErr, addrs) => {
        if (rErr || !addrs || addrs.length === 0) return callback(err || rErr);
        callback(null, addrs.map((a) => ({ address: a, family: 4 })));
      });
    });
  } else {
    origLookup(hostname, options, (err, address, family) => {
      if (!err && address) return callback(null, address, family);
      resolver.resolve4(hostname, (rErr, addrs) => {
        if (rErr || !addrs || addrs.length === 0) return callback(err || rErr);
        callback(null, addrs[0], 4);
      });
    });
  }
};

const connectionString = process.env.DATABASE_URL;

let pool = null;

if (connectionString) {
  pool = new Pool({
    connectionString,
    ssl: {
      rejectUnauthorized: false,
    },
  });

  pool.on('error', (err) => {
    console.error('Unexpected error on idle PostgreSQL client:', err);
  });
} else {
  console.warn('⚠️ DATABASE_URL not set. Running without PostgreSQL connection.');
}

async function query(text, params) {
  if (!pool) {
    throw new Error('Database pool not initialized. Please configure DATABASE_URL in .env');
  }
  return pool.query(text, params);
}

async function initDb() {
  if (!pool) return;

  try {
    const client = await pool.connect();
    console.log('✅ Connected to Neon PostgreSQL database');

    // Create tables
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(64) PRIMARY KEY,
        name VARCHAR(255),
        alias VARCHAR(100),
        username VARCHAR(100),
        email VARCHAR(255) UNIQUE,
        password_hash TEXT,
        avatar JSONB DEFAULT '{"emoji": "🦊", "color": "#06b6d4"}'::jsonb,
        mood VARCHAR(100),
        interests JSONB DEFAULT '[]'::jsonb,
        mental_state VARCHAR(100),
        reputation INTEGER DEFAULT 0,
        is_anonymous BOOLEAN DEFAULT FALSE,
        study_streak INTEGER DEFAULT 0,
        total_focus_minutes INTEGER DEFAULT 0,
        doubts_resolved INTEGER DEFAULT 0,
        battles_won INTEGER DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );

      ALTER TABLE users ADD COLUMN IF NOT EXISTS name VARCHAR(255);
      ALTER TABLE users ADD COLUMN IF NOT EXISTS alias VARCHAR(100);

      CREATE TABLE IF NOT EXISTS rooms (
        id VARCHAR(64) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        topic VARCHAR(100) NOT NULL,
        description TEXT,
        participants JSONB DEFAULT '[]'::jsonb,
        pomodoro JSONB DEFAULT '{"duration": 25, "breakDuration": 5, "isRunning": false, "timeLeft": 1500, "isBreak": false, "cycle": 0}'::jsonb,
        is_active BOOLEAN DEFAULT TRUE,
        created_by VARCHAR(64),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        max_participants INTEGER DEFAULT 10
      );

      CREATE TABLE IF NOT EXISTS thoughts (
        id VARCHAR(64) PRIMARY KEY,
        text TEXT NOT NULL,
        topic VARCHAR(100) NOT NULL,
        author VARCHAR(100) NOT NULL,
        author_emoji VARCHAR(16) DEFAULT '🦉',
        upvotes INTEGER DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS thought_answers (
        id VARCHAR(64) PRIMARY KEY,
        thought_id VARCHAR(64) REFERENCES thoughts(id) ON DELETE CASCADE,
        text TEXT NOT NULL,
        author VARCHAR(100) NOT NULL,
        upvotes INTEGER DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);
      CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
    `);

    client.release();
    console.log('✅ Database schema initialized successfully in Neon PostgreSQL');
  } catch (err) {
    console.error('❌ Failed to connect/initialize Neon PostgreSQL database:', err.message);
  }
}

module.exports = {
  pool,
  query,
  initDb,
};

const crypto = require('crypto');
const session = require('express-session');

const COOKIE_NAME = 'shopping.sid';
const MAX_AGE = Number(process.env.SESSION_MAX_AGE_MS) || 5 * 60 * 1000; // 5 minutes

const sessionMiddleware = session({
  name: COOKIE_NAME,
  // Without SESSION_SECRET a random one is used (sessions live in memory anyway)
  secret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
  resave: false,
  saveUninitialized: false,
  rolling: true, // every request restarts the 5 minutes
  cookie: { maxAge: MAX_AGE, httpOnly: true, sameSite: 'lax' },
});

module.exports = { sessionMiddleware, COOKIE_NAME };

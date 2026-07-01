const bcrypt = require('bcryptjs');
const { createUser, findUserByUsername } = require('../models/userModel');
const { signToken } = require('../utils/jwt');

async function register(req, res, next) {
  try {
    const { username, password } = req.body;

    const existing = await findUserByUsername(username);
    if (existing) {
      return res.status(409).json({ error: "Ce nom d'utilisateur est déjà pris" });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await createUser({ username, passwordHash });

    const token = signToken({ sub: user.id, username: user.username });
    res.status(201).json({ user, token });
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { username, password } = req.body;

    const user = await findUserByUsername(username);
    if (!user) {
      return res.status(401).json({ error: 'Identifiants invalides' });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Identifiants invalides' });
    }

    const token = signToken({ sub: user.id, username: user.username });
    res.json({ user: { id: user.id, username: user.username }, token });
  } catch (err) {
    next(err);
  }
}

module.exports = { register, login };

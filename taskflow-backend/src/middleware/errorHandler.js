function notFoundHandler(req, res) {
  res.status(404).json({ error: 'Route introuvable' });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.code === '23505') {
    // violation de contrainte unique PostgreSQL
    return res.status(409).json({ error: 'Conflit : ressource déjà existante' });
  }

  res.status(err.status || 500).json({ error: err.message || 'Erreur serveur' });
}

module.exports = { notFoundHandler, errorHandler };

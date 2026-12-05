export function notFound(req, res) {
  res.status(404).json({ message: `Route introuvable : ${req.originalUrl}` });
}

export function errorHandler(error, _req, res, _next) {
  console.error(error);
  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ message: error.message });
  }
  res.status(500).json({ message: 'Une erreur serveur est survenue.' });
}

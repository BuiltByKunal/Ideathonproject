function notFound(_req, res) {
  res.status(404).json({ message: "Resource not found." });
}

function errorHandler(err, _req, res, _next) {
  const status = err.status || 500;
  if (status >= 500) {
    return res.status(status).json({ message: "Something went wrong. Please try again." });
  }
  return res.status(status).json({ message: err.message || "Request failed." });
}

module.exports = { notFound, errorHandler };

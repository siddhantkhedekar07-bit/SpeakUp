export function errorHandler(err, req, res, next) {
  console.error(`[error] ${req.method} ${req.path}:`, err.message);

  // AI/service failures get a friendly message, not internals
  const status = err.status || 500;
  res.status(status).json({
    error:
      status === 500
        ? "Something went wrong while analyzing your speech. Please try again."
        : err.message,
  });
}

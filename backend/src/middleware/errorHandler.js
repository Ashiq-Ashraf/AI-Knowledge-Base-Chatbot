function errorHandler(err, req, res, next) {
  console.error('❌ Error:', err.message);

  if (err.status) {
    return res.status(err.status).json({ error: err.message });
  }

  // OpenAI API errors
  if (err.constructor?.name === 'APIError' || err.type === 'invalid_request_error') {
    return res.status(502).json({
      error: 'AI service error. Please try again.',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined,
    });
  }

  res.status(500).json({
    error: 'Internal server error. Please try again.',
    details: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
}

module.exports = errorHandler;

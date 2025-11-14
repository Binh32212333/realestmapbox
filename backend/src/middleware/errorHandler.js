const httpStatus = {
  INTERNAL_SERVER_ERROR: 500,
  NOT_FOUND: 404,
};

function notFound(req, res, next) {
  res.status(httpStatus.NOT_FOUND).json({
    error: 'Not Found',
    message: `Route ${req.originalUrl} not found`,
  });
}

// eslint-disable-next-line no-unused-vars
function generic(err, req, res, next) {
  const status = err.status || err.statusCode || httpStatus.INTERNAL_SERVER_ERROR;
  const message = err.message || 'An unexpected error occurred';

  if (process.env.NODE_ENV !== 'test') {
    // eslint-disable-next-line no-console
    console.error(err);
  }

  res.status(status).json({
    error: err.name || 'Error',
    message,
  });
}

module.exports = {
  notFound,
  generic,
};


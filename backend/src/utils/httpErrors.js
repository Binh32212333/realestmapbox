function createHttpError(status, message, name = 'HttpError') {
  const err = new Error(message);
  err.status = status;
  err.name = name;
  return err;
}

module.exports = {
  createHttpError,
};


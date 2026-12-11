// Creates an Error that carries an HTTP status code.
// The error middleware reads err.statusCode and sends it to the client.
const httpError = (statusCode, message) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

module.exports = httpError;

/**
 * Logger Middleware
 *
 * Logs HTTP requests to the console with method, protocol, host, and URL.
 * This is a simple custom logger. In production, you might want to use
 * a more sophisticated logging solution like Winston or Pino.
 *
 * Note: Morgan middleware is already used in server.js for more detailed logging.
 */
const logger = (req, res, next) => {
  console.log(
    `${req.method} ${req.protocol}://${req.get("host")}${req.originalUrl}`
  );
  next();
};

export default logger;

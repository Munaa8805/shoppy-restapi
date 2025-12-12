/**
 * Async handler wrapper
 *
 * This middleware wraps async route handlers and automatically catches
 * any errors, passing them to the error handling middleware.
 *
 * Instead of writing try/catch blocks in every controller, we wrap
 * async functions with this handler to automatically catch errors.
 *
 * @param {Function} fn - Async route handler function
 * @returns {Function} - Wrapped function that catches errors
 *
 * @example
 * // Instead of:
 * exports.getBootcamp = async (req, res, next) => {
 *   try {
 *     const bootcamp = await Bootcamp.findById(req.params.id);
 *     res.json(bootcamp);
 *   } catch (error) {
 *     next(error);
 *   }
 * };
 *
 * // We can write:
 * exports.getBootcamp = asyncHandler(async (req, res, next) => {
 *   const bootcamp = await Bootcamp.findById(req.params.id);
 *   res.json(bootcamp);
 * });
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

export default asyncHandler;

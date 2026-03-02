module.exports = (schema) => {
  return (req, res, next) => {
    try {
      schema.parse(req.body); // Zod validation
      next();
    } catch (err) {
      return res.status(400).json({ message: "Validation failed", errors: err.errors });
    }
  };
};
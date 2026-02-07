const validateTaskQuery = (req, res, next) => {
  const { completed } = req.query;

  if (completed !== undefined) {
    if (completed !== "true" && completed !== "false") {
      return res.status(400).json({
        success: false,
        message: "completed must be true or false"
      });
    }

    req.completedFilter = completed === "true";
  }

  next();
};

module.exports = validateTaskQuery;

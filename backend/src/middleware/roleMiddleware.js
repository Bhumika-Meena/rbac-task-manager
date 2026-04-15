const allowRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    res.status(403);
    return next(new Error("Forbidden: insufficient role permissions"));
  }
  next();
};

module.exports = {
  allowRoles,
};

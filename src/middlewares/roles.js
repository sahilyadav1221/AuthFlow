exports.authorize = (requiredRole) => (req, res, next) => {
  const userRole = req.user && req.user.role;
  if (!userRole) {
    const err = new Error('Unauthorized');
    err.status = 401;
    return next(err);
  }
  if (userRole !== requiredRole) {
    const err = new Error('Forbidden');
    err.status = 403;
    return next(err);
  }
  next();
};

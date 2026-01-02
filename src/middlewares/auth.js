const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

exports.authenticate = async (req, res, next) => {
  const auth = req.headers.authorization;
  const bearerToken = auth && auth.startsWith('Bearer ') ? auth.split(' ')[1] : null;
  const cookieToken = req.cookies && req.cookies.accessToken;
  const token = bearerToken || cookieToken;
  if (!token) {
    const err = new Error('Unauthorized');
    err.status = 401;
    return next(err);
  }
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id);
    if (!user) {
      const err = new Error('Unauthorized');
      err.status = 401;
      return next(err);
    }
    req.user = { id: user.id, email: user.email, role: user.role };
    next();
  } catch (err) {
    err.status = 401;
    next(err);
  }
};

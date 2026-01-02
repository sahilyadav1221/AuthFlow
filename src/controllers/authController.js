const AuthService = require('../services/authService');

exports.register = async (req, res, next) => {
  try {
    const user = await AuthService.register(req.body);
    res.status(201).json({ message: 'User registered', user: { id: user.insertId, email: req.body.email } });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { accessToken } = await AuthService.login(req.body);
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60
    });
    res.json({ accessToken });
  } catch (err) {
    next(err);
  }
};

exports.logout = async (req, res, next) => {
  try {
    res.clearCookie('accessToken');
    res.json({ message: 'Logged out' });
  } catch (err) {
    next(err);
  }
};

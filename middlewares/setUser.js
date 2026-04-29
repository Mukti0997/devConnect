const jwt = require('jsonwebtoken');
const User = require('../models/User');

const setUserFromCookie = async (req, res, next) => {
  res.locals.user = null;

  try {
    const token = req.cookies.token;

    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      // Fetch full user data for views
      const user = await User.findById(decoded.id).select('-password');
      if (user) {
        res.locals.user = user;
      }
    }
  } catch (error) {
    // Invalid token, continue without user
  }

  next();
};

module.exports = { setUserFromCookie };
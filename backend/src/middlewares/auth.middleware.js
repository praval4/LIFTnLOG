const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

async function authUserMiddleware(req, res, next) {
  try {
    const cookie = req.cookies?.token || req.cookies?.authToken;
    if (!cookie) {
      return res.status(401).json({ message: "Unauthorized,please login/ignup first" });
    }

    const payload = jwt.verify(cookie, process.env.JWT_SECRET);
    const user = await User.findById(payload.userId);
    if (!user) {
      return res.status(401).json({ message: "Unauthorized,please login/ignup first" });
    }
    req.user = user;
    req.userId = user._id;
    next();

  }
  catch (error) {
    return res.status(401).json({ message: "Unauthorized,please login/ignup first" });
  }
}

module.exports = {
  authUserMiddleware
}
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const ErrorHandler = require("../middlewares/errorHandler");
const asyncErrorHandler = require("../middlewares/asyncErrorHandler");


exports.isAuthenticatedUser = asyncErrorHandler(async (req, res, next) => {
  const token = req.cookies?.token;


  if (!token) {
    return next(new ErrorHandler("Please login to access", 401));
  }

  try {
  
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

 
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return next(new ErrorHandler("User not found", 401));
    }

    req.user = user;
    next();
  } catch (error) {

    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Access token expired",
        tokenExpired: true,
      });
    }

    return next(new ErrorHandler("Invalid or malformed token", 401));
  }
});


exports.authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(
        new ErrorHandler(
          `Role '${req.user?.role || "unknown"}' is not allowed`,
          403
        )
      );
    }
    next();
  };
};



//For also admin authentication middleware
const jwt = require("jsonwebtoken");
const User = require("../model/userModel");

module.exports = function isAuthenticated(allowedRoles = []) {
  return async (req, res, next) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized: No token" });
      }

      let token = authHeader.split(" ")[1];
      token = token.replace(/"/g, ""); // remove extra quotes if any

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      // If allowedRoles array is provided, restrict access
      if (allowedRoles.length && !allowedRoles.includes(decoded.role)) {
        return res.status(403).json({ message: "Forbidden: Access denied" });
      }

      next();
    } catch (err) {
      console.error("Auth error:", err.message);
      return res.status(401).json({ message: "Unauthorized: Invalid token" });
    }
  };
};

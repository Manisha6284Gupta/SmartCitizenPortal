// roleMiddleware.js

/**
 * Middleware to allow access only to specific user roles.
 * Usage: authorizeRoles("citizen", "department", "control")
 */
export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      const user = req.user; // Comes from verifyToken middleware

      if (!user) {
        return res.status(401).json({ message: "Unauthorized: no user found" });
      }

      if (!allowedRoles.includes(user.role)) {
        return res.status(403).json({ message: "Access forbidden: insufficient permissions" });
      }

      // User has required role
      next();
    } catch (error) {
      console.error("Role middleware error:", error);
      res.status(500).json({ message: "Server error in role authorization" });
    }
  };
};
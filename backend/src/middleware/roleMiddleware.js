// // roleMiddleware.js

// /**
//  * Middleware to allow access only to specific user roles.
//  * Usage: authorizeRoles("citizen", "department", "control")
//  */
// export const authorizeRoles = (...allowedRoles) => {
//   return (req, res, next) => {
//     try {
//       const user = req.user; // Comes from verifyToken middleware

//       if (!user) {
//         return res.status(401).json({ message: "Unauthorized: no user found" });
//       }

//       if (!allowedRoles.includes(user.role)) {
//         return res.status(403).json({ message: "Access forbidden: insufficient permissions" });
//       }

//       // User has required role
//       next();
//     } catch (error) {
//       console.error("Role middleware error:", error);
//       res.status(500).json({ message: "Server error in role authorization" });
//     }
//   };
// };


// roleMiddleware.js

/**
 * Middleware to allow access only to specific user roles.
 * Usage: authorizeRoles("citizen", "department", "control_room")
 */

export const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    try {
      // 🔐 Check user existence
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized: user not authenticated"
        });
      }

      const userRole = req.user.role?.toLowerCase();

      // 🔍 Normalize allowed roles (avoid case issues)
      const normalizedRoles = allowedRoles.map(role => role.toLowerCase());

      // ❌ Role not allowed
      if (!normalizedRoles.includes(userRole)) {
        return res.status(403).json({
          success: false,
          message: `Access denied: ${userRole} role is not allowed`
        });
      }

      // ✅ Allowed
      next();

    } catch (error) {
      console.error("Role Middleware Error:", error);
      res.status(500).json({
        success: false,
        message: "Server error in role authorization"
      });
    }
  };
};
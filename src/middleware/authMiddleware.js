const requireAdminAuth = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";

  if (!token) {
    return res.status(401).json({ message: "Authentication required" });
  }

  if (token !== "demo-admin-token") {
    return res.status(403).json({ message: "Forbidden" });
  }

  return next();
};

module.exports = requireAdminAuth;
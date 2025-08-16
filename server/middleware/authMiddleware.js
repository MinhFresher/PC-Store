const jwt = require("jsonwebtoken");
const SECRET_KEY = "ditmechungmay"; 

// Verify Token 
exports.verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: " Access Denied: No Token Provided!" });
  }

  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded; 
    next();
  } catch (error) {
    return res.status(403).json({ message: "❌ Invalid Token!" });
  }
};

// Admin Role
exports.isAdmin = (req, res, next) => {
  if (req.user.VaiTro !== "QuanTri") {
    return res.status(403).json({ message: "❌ Access Denied: Admins Only!" });
  }
  next();
};

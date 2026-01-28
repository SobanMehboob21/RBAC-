// import jwt from "jsonwebtoken";

// const verifyToken = async (req, res, next) => {
//   let token;
//   let authHeader = req.headers.Authorization || req.headers.authorization;
//   if (authHeader && authHeader.startsWith("Bearer")) {
//     token = authHeader.split(" ")[1];
//     if (!token) {
//       return res.status(401).json({ message: "no token" });
//     }
//     try {
//       const decode = jwt.verify(token, process.env.JWT_SECRET);
//       req.user = decode;
//       console.log("THE decoded user is", req.user);
//       next()
//     } catch (error) {
//       res.status(404).json({ message: "Token not valid" });
//     }
//   }
//   else{
//     return res.status(401).json({ message: "No Token" });
//   }
// };

// export default verifyToken;
import jwt from "jsonwebtoken";

const verifyToken = async (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers.Authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access denied. No token provided." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    req.user = decoded; // { id: "...", role: "user" } ← this is correct
    console.log("Decoded user:", req.user); // Good for debugging

    next(); // Proceed to protected route
  } catch (error) {
    // Handle different JWT errors nicely (optional but recommended)
    if (error.name === "JsonWebTokenError") {
      return res.status(401).json({ message: "Invalid token" });
    }
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Token expired" });
    }

    return res.status(401).json({ message: "Token verification failed" });
  }
};

export default verifyToken;
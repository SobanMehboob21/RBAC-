// import { Router } from "express";
// import verifyToken from "../middleware/auth.middleware.js";
// import authorizeRoles from "../middleware/role.middleware.js";

// const router = Router();

// router.get("/admin", verifyToken, authorizeRoles("admin"), (req, res) => {
//   res.json({ messgae: "welcome admin" });
// });

// router.get(
//   "/employerr",
//   verifyToken,
//   authorizeRoles("admin,employerr"),
//   (req, res) => {
//     res.json({ messgae: "welcome employerr" });
//   },
// );

// router.get("/user", verifyToken, authorizeRoles("admin,user"), (req, res) => {
//   res.json({ messgae: "welcome user" });
// });

// export default router;

import { Router } from "express";
import verifyToken from "../middleware/auth.middleware.js";
import authorizeRoles from "../middleware/role.middleware.js";

const router = Router();

router.get(
  "/admin",
  verifyToken,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({ message: "welcome admin" });
  }
);

router.get(
  "/employerr",
  verifyToken,
  authorizeRoles("admin", "manager"),
  (req, res) => {
    res.json({ message: "welcome manager" });
  }
);

router.get(
  "/user",
  verifyToken,
  authorizeRoles("admin", "user"),
  (req, res) => {
    res.json({ message: "welcome user" });
  }
);

export default router;

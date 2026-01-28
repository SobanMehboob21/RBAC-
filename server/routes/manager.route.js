import { Router } from "express";
import { sendManagerRequest } from "../controllers/manager.controllers.js";
import { getAllRequests } from "../controllers/user.controllers.js";
import verifyToken from "../middleware/auth.middleware.js";
// import { GetUserData } from "../controllers/user.controllers.js";

const router = Router();

router.post("/manager-request",verifyToken, sendManagerRequest);
// router.get("/user-data",GetUserData)
router.get("/get-requests", verifyToken, getAllRequests);

export default router;

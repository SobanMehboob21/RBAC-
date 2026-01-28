import { Router } from 'express';
import { Login, SignUp } from '../controllers/auth.controllers.js';
// import { upgradeToManager } from '../controllers/manager.controllers.js';

const router = Router();

router.post("/signup", SignUp);
router.post("/login", Login);
// router.post("/manager-role",upgradeToManager)
export default router;




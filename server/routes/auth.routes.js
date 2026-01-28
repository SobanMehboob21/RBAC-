import { Router } from 'express';
import { Login, SignUp } from '../controllers/auth.controllers.js';

const router = Router();

router.post("/signup", SignUp);
router.post("/login", Login);

export default router;




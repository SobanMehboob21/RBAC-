import { Router } from "express";
import { sendManagerRequest } from "../controllers/manager.controllers.js";


const router=Router()

router.post("/manager-request",sendManagerRequest)


export default router
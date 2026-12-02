import express from "express";
import {
  getAdminByIdController,
  getAdminProfileController,
  updateAdminController,
  getAdminsController,
} from "../Controllers/Admins.controller.js";


const router = express.Router();
import {verifyToken} from "../Middleware/Auth.Middleware.js";
router.use(verifyToken);
import {globalRateLimiter} from "../Middleware/Rate_Limiter.Middleware.js"
router.use(globalRateLimiter)

router.get("/profile", getAdminProfileController);
router.get("/get/:id", getAdminByIdController);

router.put("/", updateAdminController);
router.get("/all", getAdminsController);


export default router;
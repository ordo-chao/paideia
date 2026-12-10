import express from "express";
import {
  getAdminByIdController,
  getAdminProfileController,
  updateAdminController,
  getAdminsController,
} from "../controllers/admins.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.get("/profile", getAdminProfileController);
router.get("/get/:id", getAdminByIdController);

router.put("/", updateAdminController);
router.get("/all", getAdminsController);


export default router;
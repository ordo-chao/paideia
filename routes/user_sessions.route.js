import express from "express";
import {
  getUserSessionByIdController,
  getAllUserSessionController,
  revokeUserSessionController,
  revokeAllUserSessionsController,
} from "../controllers/user_sessions.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.get("/get/:id", getUserSessionByIdController);
router.get("/all/user", getAllUserSessionController);
router.delete("/delete/:id", revokeUserSessionController);
router.delete("/all/user", revokeAllUserSessionsController);


export default router;
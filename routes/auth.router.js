import express from "express";
import {
  googleLoginController
} from "../controllers/auth.controller.js"


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/google", googleLoginController);


export default router;
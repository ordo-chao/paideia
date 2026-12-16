import express from "express";
import {
  googleLoginController
} from "../controllers/auth.controller.js"


const router = express.Router();
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)

router.post("/google", googleLoginController);


export default router;
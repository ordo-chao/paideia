import express from "express";
import {
  googleLoginController,
  refreshUserSessionController,
  microsoftLoginController
} from "../controllers/auth.controller.js"


const router = express.Router();
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)

router.post("/google", googleLoginController);
router.post("/microsoft", microsoftLoginController);
router.post("/refresh",refreshUserSessionController );


export default router;
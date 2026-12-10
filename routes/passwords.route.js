import { Router } from "express";
import {updatePasswordController , validateTokenController , getVerificationCodeController , verifyVerificationController } from '../controllers/passwords.controller.js'

const router = Router();
import {passwordResetRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(passwordResetRateLimiter)


router.post('/update', updatePasswordController);
router.post('/validate', validateTokenController);
router.post('/code', getVerificationCodeController);

router.post('/verify', verifyVerificationController);



export default router
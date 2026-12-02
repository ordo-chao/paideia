import { Router } from "express";
import {updatePasswordController , validateTokenController , getVerificationCodeController , verifyVerificationController } from '../Controllers/Password.controller.js'

const router = Router();
import {passwordResetRateLimiter} from "../Middleware/Rate_Limiter.Middleware.js"
router.use(passwordResetRateLimiter)


router.post('/update', updatePasswordController);
router.post('/validate', validateTokenController);
router.post('/code', getVerificationCodeController);

router.post('/verify', verifyVerificationController);



export default router
import express from "express";
import {
  getTeacherByIdController,
  getTeacherProfileController,
  updateTeacherController,
  getTeachersController,
  getTeacherByTSCController
} from "../controllers/teachers.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.get("/profile", getTeacherProfileController);
router.get("/get/:id", getTeacherByIdController);
router.get("/tsc/:tsc", getTeacherByTSCController);

router.put("/", updateTeacherController);
router.get("/all", getTeachersController);


export default router;
import express from "express";
import {
  getTeacherByIdController,
  getTeacherProfileController,
  updateTeacherController,
  getTeachersController,
  getTeacherByTSCController
} from "../Controllers/Teachers.controller.js";


const router = express.Router();
import {verifyToken} from "../Middleware/Auth.Middleware.js";
router.use(verifyToken);
import {globalRateLimiter} from "../Middleware/Rate_Limiter.Middleware.js"
router.use(globalRateLimiter)

router.get("/profile", getTeacherProfileController);
router.get("/get/:id", getTeacherByIdController);
router.get("/tsc/:tsc", getTeacherByTSCController);

router.put("/", updateTeacherController);
router.get("/all", getTeachersController);


export default router;
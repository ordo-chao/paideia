import express from "express";
import {
  getStudentByIdController,
  getStudentProfileController,
  updateStudentController,
  getStudentsController , 
  getParentsController
} from "../controllers/students.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.get("/profile", getStudentProfileController);
router.get("/get/:id", getStudentByIdController);
router.put("/", updateStudentController);
router.get("/all", getStudentsController);

router.get("/parents/:student_id", getParentsController);


export default router;
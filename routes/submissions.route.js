import express from "express";
import {
  createSubmissionController,
  getSubmissionByIdController,
  updateSubmissionController,
  getAllSubmissionController,
  deleteSubmissionController,
  searchSubmissionController,
  getAllSubmissionByAssignmentIdController,
  getAllSubmissionByStudentIdController
} from "../controllers/submissions.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/create", createSubmissionController);
router.get("/get/:id", getSubmissionByIdController);
router.put("/update/:id", updateSubmissionController);
router.get("/all", getAllSubmissionController);
router.delete("/delete/:id", deleteSubmissionController);
router.get("/search", searchSubmissionController);
router.get("/assignment/:assignment_id", getAllSubmissionByAssignmentIdController);
router.get("/student/:student_id", getAllSubmissionByStudentIdController);


export default router;
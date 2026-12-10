import express from "express";
import {
  createDynamicQuestionController,
  getDynamicQuestionByIdController,
  updateDynamicQuestionController,
  getAllDynamicQuestionController,
  deleteDynamicQuestionController,
  searchDynamicQuestionController,
  getAllDynamicQuestionByAssignmentIdController
} from "../controllers/dynamic_questions.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/create", createDynamicQuestionController);
router.get("/get/:id", getDynamicQuestionByIdController);
router.put("/update/:id", updateDynamicQuestionController);
router.get("/all", getAllDynamicQuestionController);
router.delete("/delete/:id", deleteDynamicQuestionController);
router.get("/search", searchDynamicQuestionController);
router.get("/assignment/:assignment_id", getAllDynamicQuestionByAssignmentIdController);


export default router;
import express from "express";
import {
  createQuestionResponseController,
  getQuestionResponseByIdController,
  updateQuestionResponseController,
  getAllQuestionResponseController,
  deleteQuestionResponseController,
  searchQuestionResponseController
} from "../controllers/question_responses.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/create", createQuestionResponseController);
router.get("/get/:id", getQuestionResponseByIdController);
router.put("/update/:id", updateQuestionResponseController);
router.get("/all", getAllQuestionResponseController);
router.delete("/delete/:id", deleteQuestionResponseController);
router.get("/search", searchQuestionResponseController);


export default router;
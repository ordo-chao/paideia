import express from "express";
import {
  createFeedbackController,
  getFeedbackByIdController,
  updateFeedbackController,
  getAllFeedbackController,
  deleteFeedbackController,
} from "../controllers/feedbacks.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/create", createFeedbackController);
router.get("/get/:id", getFeedbackByIdController);
router.put("/update/:id", updateFeedbackController);
router.get("/all", getAllFeedbackController);
router.delete("/delete/:id", deleteFeedbackController);


export default router;
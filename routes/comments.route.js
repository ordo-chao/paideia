import express from "express";
import {
  createCommentController,
  getCommentByIdController,
  updateCommentController,
  getAllCommentController,
  deleteCommentController,
} from "../controllers/comments.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/create", createCommentController);
router.get("/get/:id", getCommentByIdController);
router.put("/update/:id", updateCommentController);
router.get("/all", getAllCommentController);
router.delete("/delete/:id", deleteCommentController);


export default router;
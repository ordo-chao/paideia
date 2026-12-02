import express from "express";
import {
  createQuestionResponseController,
  getQuestionResponseByIdController,
  updateQuestionResponseController,
  getAllQuestionResponseController,
  deleteQuestionResponseController,
  searchQuestionResponseController
} from "../Controllers/Question_Responses.controller.js";


const router = express.Router();
import {verifyToken} from "../Middleware/Auth.Middleware.js";
router.use(verifyToken);
import {globalRateLimiter} from "../Middleware/Rate_Limiter.Middleware.js"
router.use(globalRateLimiter)

router.post("/create", createQuestionResponseController);
router.get("/get/:id", getQuestionResponseByIdController);
router.put("/update/:id", updateQuestionResponseController);
router.get("/all", getAllQuestionResponseController);
router.delete("/delete/:id", deleteQuestionResponseController);
router.get("/search", searchQuestionResponseController);


export default router;
import express from "express";
import {
  createSubjectsController,
  getSubjectsByIdController,
  updateSubjectsController,
  getAllSubjectsController,
  deleteSubjectsController,
  searchSubjectsController
} from "../controllers/subjects.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/create", createSubjectsController);
router.get("/get/:id", getSubjectsByIdController);
router.put("/update/:id", updateSubjectsController);
router.get("/all", getAllSubjectsController);
router.delete("/delete/:id", deleteSubjectsController);
router.get("/search", searchSubjectsController);


export default router;
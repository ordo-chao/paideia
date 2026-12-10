import express from "express";
import {
  createClassSubjectsController,
  getClassSubjectsByIdController,
  updateClassSubjectsController,
  getAllClassSubjectsController,
  deleteClassSubjectsController,
  searchClassSubjectsController
} from "../controllers/class_subjects.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/create", createClassSubjectsController);
router.get("/get/:id", getClassSubjectsByIdController);
router.put("/update/:id", updateClassSubjectsController);
router.get("/all", getAllClassSubjectsController);
router.delete("/delete/:id", deleteClassSubjectsController);
router.get("/search", searchClassSubjectsController);


export default router;
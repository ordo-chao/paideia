import express from "express";
import {
  createGradeController,
  getGradeByIdController,
  updateGradeController,
  getAllGradeController,
  deleteGradeController,
} from "../controllers/grades.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/create", createGradeController);
router.get("/get/:id", getGradeByIdController);
router.put("/update/:id", updateGradeController);
router.get("/all", getAllGradeController);
router.delete("/delete/:id", deleteGradeController);


export default router;
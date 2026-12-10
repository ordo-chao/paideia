import express from "express";
import {
  createAcademicYearController,
  getAcademicYearByIdController,
  updateAcademicYearController,
  getAllAcademicYearController,
  deleteAcademicYearController,
  searchAcademicYearController
} from "../controllers/academic_years.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);


router.post("/create", createAcademicYearController);
router.get("/get/:id", getAcademicYearByIdController);
router.put("/update/:id", updateAcademicYearController);
router.get("/all", getAllAcademicYearController);
router.delete("/delete/:id", deleteAcademicYearController);
router.get("/search", searchAcademicYearController);


export default router;
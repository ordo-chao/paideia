import express from "express";
import {
  createDormitoryController,
  getDormitoryByIdController,
  updateDormitoryController,
  getAllDormitoryController,
  deleteDormitoryController,
} from "../controllers/dormitorys.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);


router.post("/create", createDormitoryController);
router.get("/get/:id", getDormitoryByIdController);
router.put("/update/:id", updateDormitoryController);
router.get("/all", getAllDormitoryController);
router.delete("/delete/:id", deleteDormitoryController);

export default router;
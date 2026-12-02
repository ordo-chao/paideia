import express from "express";
import {
  createDormitoryController,
  getDormitoryByIdController,
  updateDormitoryController,
  getAllDormitoryController,
  deleteDormitoryController,
} from "../Controllers/Dormitorys.controller.js";


const router = express.Router();
import {verifyToken} from "../Middleware/Auth.Middleware.js";
import {globalRateLimiter} from "../Middleware/Rate_Limiter.Middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);


router.post("/create", createDormitoryController);
router.get("/get/:id", getDormitoryByIdController);
router.put("/update/:id", updateDormitoryController);
router.get("/all", getAllDormitoryController);
router.delete("/delete/:id", deleteDormitoryController);

export default router;
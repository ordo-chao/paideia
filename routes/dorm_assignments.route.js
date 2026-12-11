import express from "express";
import {
  createDormAssignmentController,
  getDormAssignmentByIdController,
  updateDormAssignmentController,
  getAllDormAssignmentController,
  deleteDormAssignmentController,
} from "../controllers/dorm_assignments.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);


router.post("/create", createDormAssignmentController);
router.get("/get/:id", getDormAssignmentByIdController);
router.put("/update/:id", updateDormAssignmentController);
router.get("/all", getAllDormAssignmentController);
router.delete("/delete/:id", deleteDormAssignmentController);

export default router;
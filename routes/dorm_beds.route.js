import express from "express";
import {
  createDormBedsController,
  getDormBedsByIdController,
  updateDormBedsController,
  getAllDormBedsController,
  deleteDormBedsController,
} from "../controllers/dorm_beds.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);


router.post("/create", createDormBedsController);
router.get("/get/:id", getDormBedsByIdController);
router.put("/update/:id", updateDormBedsController);
router.get("/all", getAllDormBedsController);
router.delete("/delete/:id", deleteDormBedsController);

export default router;
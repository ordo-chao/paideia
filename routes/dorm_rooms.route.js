import express from "express";
import {
  createDormRoomController,
  getDormRoomByIdController,
  updateDormRoomController,
  getAllDormRoomController,
  deleteDormRoomController,
} from "../controllers/dorm_rooms.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);


router.post("/create", createDormRoomController);
router.get("/get/:id", getDormRoomByIdController);
router.put("/update/:id", updateDormRoomController);
router.get("/all", getAllDormRoomController);
router.delete("/delete/:id", deleteDormRoomController);

export default router;
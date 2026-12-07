import express from "express";
import {
  createDormRoomController,
  getDormRoomByIdController,
  updateDormRoomController,
  getAllDormRoomController,
  deleteDormRoomController,
} from "../Controllers/DormRooms.controller.js";


const router = express.Router();
import {verifyToken} from "../Middleware/Auth.Middleware.js";
import {globalRateLimiter} from "../Middleware/Rate_Limiter.Middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);


router.post("/create", createDormRoomController);
router.get("/get/:id", getDormRoomByIdController);
router.put("/update/:id", updateDormRoomController);
router.get("/all", getAllDormRoomController);
router.delete("/delete/:id", deleteDormRoomController);

export default router;
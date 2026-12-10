import express from "express";
import {
  createAnnouncementController,
  getAnnouncementByIdController,
  updateAnnouncementController,
  getAllAnnouncementController,
  deleteAnnouncementController,
  searchAnnouncementController
} from "../controllers/announcements.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/create", createAnnouncementController);
router.get("/get/:id", getAnnouncementByIdController);
router.put("/update/:id", updateAnnouncementController);
router.get("/all", getAllAnnouncementController);
router.delete("/delete/:id", deleteAnnouncementController);
router.get("/search", searchAnnouncementController);


export default router;
import express from "express";
import {
  createAnnouncementController,
  getAnnouncementByIdController,
  updateAnnouncementController,
  getAllAnnouncementController,
  deleteAnnouncementController,
  searchAnnouncementController
} from "../Controllers/Announcements.controller.js";


const router = express.Router();
import {verifyToken} from "../Utils/JWT.js";

router.use(verifyToken);

router.post("/create", createAnnouncementController);
router.get("/get/:id", getAnnouncementByIdController);
router.put("/update/:id", updateAnnouncementController);
router.get("/all", getAllAnnouncementController);
router.delete("/delete/:id", deleteAnnouncementController);
router.get("/search", searchAnnouncementController);


export default router;
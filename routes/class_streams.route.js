import express from "express";
import {
  createClassStreamsController,
  getClassStreamsByIdController,
  updateClassStreamsController,
  getAllClassStreamsController,
  deleteClassStreamsController,
  searchClassStreamsController
} from "../controllers/class_streams.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/create", createClassStreamsController);
router.get("/get/:id", getClassStreamsByIdController);
router.put("/update/:id", updateClassStreamsController);
router.get("/all", getAllClassStreamsController);
router.delete("/delete/:id", deleteClassStreamsController);
router.get("/search", searchClassStreamsController);


export default router;
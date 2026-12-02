import express from "express";
import {
  createClassStreamsController,
  getClassStreamsByIdController,
  updateClassStreamsController,
  getAllClassStreamsController,
  deleteClassStreamsController,
  searchClassStreamsController
} from "../Controllers/Class_Streams.controller.js";


const router = express.Router();
import {verifyToken} from "../Middleware/Auth.Middleware.js";
import {globalRateLimiter} from "../Middleware/Rate_Limiter.Middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/create", createClassStreamsController);
router.get("/get/:id", getClassStreamsByIdController);
router.put("/update/:id", updateClassStreamsController);
router.get("/all", getAllClassStreamsController);
router.delete("/delete/:id", deleteClassStreamsController);
router.get("/search", searchClassStreamsController);


export default router;
import express from "express";
import {
  createTermController,
  getTermByIdController,
  updateTermController,
  getAllTermController,
  deleteTermController,
  searchTermController
} from "../controllers/terms.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.post("/create", createTermController);
router.get("/get/:id", getTermByIdController);
router.put("/update/:id", updateTermController);
router.get("/all", getAllTermController);
router.delete("/delete/:id", deleteTermController);
router.get("/search", searchTermController);


export default router;
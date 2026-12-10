import express from "express";
import {
  getParentByIdController,
  getParentProfileController,
  updateParentController,
  getParentsController,
  assignChildrenController,
  getChildrenController
} from "../controllers/parents.controller.js";


const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter} from "../middleware/rate_limiter.middleware.js"
router.use(globalRateLimiter)
router.use(verifyToken);

router.get("/profile", getParentProfileController);
router.get("/get/:id", getParentByIdController);
router.put("/", updateParentController);
router.get("/all", getParentsController);

router.get("/children/:parent_id", getChildrenController);
router.post("/assign", assignChildrenController);


export default router;
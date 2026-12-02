import express from "express";
import {
  getParentByIdController,
  getParentProfileController,
  updateParentController,
  getParentsController,
  assignChildrenController,
  getChildrenController
} from "../Controllers/Parents.controller.js";


const router = express.Router();
import {verifyToken} from "../Middleware/Auth.Middleware.js";
router.use(verifyToken);
import {globalRateLimiter} from "../Middleware/Rate_Limiter.Middleware.js"
router.use(globalRateLimiter)

router.get("/profile", getParentProfileController);
router.get("/get/:id", getParentByIdController);
router.put("/", updateParentController);
router.get("/all", getParentsController);

router.get("/children/:parent_id", getChildrenController);
router.post("/assign", assignChildrenController);


export default router;
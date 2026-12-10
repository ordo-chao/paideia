import express from "express";
import {
  createUserController,
  getUserByIdController,
  updateUserController,
  deleteUserController,
  loginUserController,
  getUserProfileController,
  getUsersController
} from "../controllers/users.controller.js";

const router = express.Router();
import {verifyToken} from "../middleware/auth.middleware.js";
import {globalRateLimiter , authRateLimiter} from "../middleware/rate_limiter.middleware.js"
// router.use(verifyToken);

router.post("/login", authRateLimiter, loginUserController);
router.get("/profile", globalRateLimiter, verifyToken, getUserProfileController);

router.post("/register",authRateLimiter, createUserController);
router.get("/get/:id",authRateLimiter, verifyToken, getUserByIdController);
router.put("/",authRateLimiter, verifyToken, updateUserController);
router.delete("/",authRateLimiter, verifyToken, deleteUserController);
router.get("/all",authRateLimiter, verifyToken, getUsersController);


export default router;
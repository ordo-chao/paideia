import express from "express";
import {
  createCommentController,
  getCommentByIdController,
  updateCommentController,
  getAllCommentController,
  deleteCommentController,
} from "../Controllers/Comments.controller.js";


const router = express.Router();
import {verifyToken} from "../Utils/JWT.js";

router.use(verifyToken);

router.post("/create", createCommentController);
router.get("/get/:id", getCommentByIdController);
router.put("/update/:id", updateCommentController);
router.get("/all", getAllCommentController);
router.delete("/delete/:id", deleteCommentController);


export default router;
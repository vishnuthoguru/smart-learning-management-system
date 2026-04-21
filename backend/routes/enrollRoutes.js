import express from "express";
import { enrollCourse } from "../controllers/enrollController.js";

const router = express.Router();

router.post("/", enrollCourse);

export default router;
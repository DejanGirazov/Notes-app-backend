import express from "express";
import { protectRoute } from "../middleware/authMiddleware.js";
import {getProjects, getProject, createProject, updateProject, deleteProject} from "../controllers/projectController.js";

const router = express.Router();

router.get("/getProjects",protectRoute, getProjects);
router.get("/getProject/:id",protectRoute, getProject);
router.post("/createProject",protectRoute, createProject);
router.put("/updateProject/:id",protectRoute, updateProject);
router.delete("/deleteProject/:id",protectRoute, deleteProject);

export default router;
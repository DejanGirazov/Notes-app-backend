import express from "express";
import { protectRoute } from "../middleware/protectRoute.js";
import {getProjects, getProject, createProject, updateProject, deleteProject, searchProjects} from "../controllers/projectController.js";

const router = express.Router();

router.get("/getProjects",protectRoute, getProjects);
router.get("/getProject/:id",protectRoute, getProject);
router.post("/createProject",protectRoute, createProject);
router.put("/updateProject/:id",protectRoute, updateProject);
router.delete("/deleteProject/:id",protectRoute, deleteProject);
router.get("/search", protectRoute, searchProjects);

export default router;
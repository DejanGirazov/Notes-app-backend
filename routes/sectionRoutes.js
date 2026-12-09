import express from "express";
import { protectRoute } from "../middleware/protectRoute.js";
import {
    getSections,
    getSection,
    createSection,
    updateSection,
    deleteSection,
    searchSections
} from "../controllers/sectionController.js";

const router = express.Router();

router.get("/getSections/:projectId",protectRoute, getSections);
router.get("/getSection/:projectId/:id",protectRoute, getSection);
router.post("/createSection/:projectId",protectRoute, createSection);
router.put("/updateSection/:projectId/:id",protectRoute, updateSection);
router.delete("/deleteSection/:projectId/:id",protectRoute, deleteSection);
router.get("/search/:projectId", protectRoute, searchSections);

export default router;
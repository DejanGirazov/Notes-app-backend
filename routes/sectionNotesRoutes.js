import express from "express";
import { protectRoute } from "../middleware/authMiddleware.js";
import {
    getNotes,
    getNote,
    createNote,
    updateNote,
    deleteNote
} from "../controllers/sectionNotesController.js";

const router = express.Router();

router.get("/getNotes/:projectId/:sectionId",protectRoute, getNotes);
router.get("/getNotes/:id/:projectId/:sectionId",protectRoute, getNote);
router.post("/createNote/:projectId/:sectionId",protectRoute, createNote);
router.put("/updateNote/:id/:projectId/:sectionId",protectRoute, updateNote);
router.delete("/deleteNote/:id/:projectId/:sectionId",protectRoute, deleteNote);

export default router;
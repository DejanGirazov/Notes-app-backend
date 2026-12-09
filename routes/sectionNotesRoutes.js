import express from "express";
import { protectRoute } from "../middleware/protectRoute.js";
import {
    getNotes,
    getNote,
    createNote,
    updateNote,
    deleteNote,
    searchNotes
} from "../controllers/sectionNotesController.js";

const router = express.Router();

router.get("/getNotes/:projectId/:sectionId",protectRoute, getNotes);
router.get("/getNotes/:id/:projectId/:sectionId",protectRoute, getNote);
router.post("/createNote/:projectId/:sectionId",protectRoute, createNote);
router.put("/updateNote/:id/:projectId/:sectionId",protectRoute, updateNote);
router.delete("/deleteNote/:id/:projectId/:sectionId",protectRoute, deleteNote);
router.get("/search/:projectId/:sectionId", protectRoute, searchNotes);

export default router;
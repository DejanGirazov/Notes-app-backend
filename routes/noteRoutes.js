import express from "express";
import { protectRoute } from "../middleware/protectRoute.js";
import { getNotes, getNote, createNote, updateNote, deleteNote,searchNotes, getFeed } from "../controllers/noteController.js";

const router = express.Router();

router.get("/getNotes",protectRoute, getNotes);
router.get("/getNote/:id",protectRoute, getNote);
router.post("/createNote",protectRoute, createNote);
router.put("/updateNote/:id",protectRoute, updateNote);
router.delete("/deleteNote/:id",protectRoute, deleteNote);
router.get("/search", protectRoute, searchNotes);
router.get("/feed", protectRoute, getFeed)

export default router;
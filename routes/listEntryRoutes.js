import express from "express";
import { protectRoute } from "../middleware/authMiddleware.js";
import {
    getListEntries,
    getListEntry,
    createListEntry,
    updateListEntry,
    deleteListEntry
} from "../controllers/listEntryController.js";

const router = express.Router();

router.get("/getEntries/:listId", protectRoute, getListEntries);
router.get("/getEntry/:id/:listId", protectRoute, getListEntry);
router.post("/createEntry/:listId", protectRoute, createListEntry);
router.put("/updateEntry/:id/:listId", protectRoute, updateListEntry);
router.delete("/deleteEntry/:id/:listId", protectRoute, deleteListEntry);

export default router;
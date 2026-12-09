import express from "express";
import { protectRoute } from "../middleware/protectRoute.js";
import {
    getLists,
    getList,
    createList,
    updateList,
    deleteList,
    searchLists
} from "../controllers/listController.js";

const router = express.Router();

router.get("/getLists",protectRoute, getLists);
router.get("/getList/:id",protectRoute, getList);
router.post("/createList",protectRoute, createList);
router.put("/updateList/:id",protectRoute, updateList);
router.delete("/deleteList/:id",protectRoute, deleteList);
router.get("/search", protectRoute, searchLists);

export default router;
import express from "express";
import { signUp, logIn, getMe, update } from "../controllers/authController.js";
import { protectRoute } from "../middleware/protectRoute.js";

const router = express.Router();

router.post("/signUp", signUp);
router.post("/logIn", logIn);
router.get("/getMe",protectRoute, getMe);
router.put("/update",protectRoute, update);

export default router;

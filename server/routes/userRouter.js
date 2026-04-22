import express from "express";
import {
    register,
    login,
    logout,
    getProfile,
    updateProfile,
} from "../controllers/authController.js";
import auth from "../middlewares/auth.js";
import upload from "../middlewares/multer.js";

const router = express.Router();

router.post("/register", (req, res, next) => {
    req.body.role = "user";
    register(req, res, next);
});
router.post("/login", login);
router.get("/logout", logout);
router.get("/profile", auth("user"), getProfile);
router.put("/update-profile", auth("user"), upload.single("profilePic"), updateProfile);

export default router;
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

const adminRouter = express.Router();

adminRouter.post("/register", (req, res, next) => {
    req.body.role = "admin";
    register(req, res, next);
});
adminRouter.post("/login", login);
adminRouter.get("/logout", logout);
adminRouter.get("/profile", auth("admin"), getProfile);
adminRouter.put("/update-profile", auth("admin"), upload.single("profilePic"), updateProfile);

export default adminRouter;
import jwt from "jsonwebtoken";
import User from "../models/userSchema.js";
import { AppError, catchAsync } from "./errorMiddleware.js";

const auth = (...roles) => {
    return catchAsync(async (req, res, next) => {
        let token = req.cookies.token;

        if (roles.includes("user") && !roles.includes("admin") && req.cookies.userToken) {
            token = req.cookies.userToken;
        } else if (!token) {
            token = req.cookies.userToken;
        }

        if (!token) {
            throw new AppError("Not logged in", 401);
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id);

        if (!user) {
            throw new AppError("User no longer exists", 401);
        }

        if (roles.length && !roles.includes(user.role)) {
            throw new AppError(`Access Denied`, 403);
        }

        req.user = user;
        next();
    });
};

export default auth;

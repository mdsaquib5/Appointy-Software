import User from "../models/userSchema.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/token.js";
import { catchAsync, AppError } from "../middlewares/errorMiddleware.js";
import cloudinary from "../configs/cloudinary.js";

const sendToken = (user, statusCode, res, message) => {
    const token = generateToken(user._id);
    const cookieName = user.role === "admin" ? "token" : "userToken";

    const cookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "none",
        maxAge: 1000 * 60 * 60 * 24 * 365,
    };

    res.cookie(cookieName, token, cookieOptions);
    user.password = undefined;

    res.status(statusCode).json({
        success: true,
        message,
        user,
    });
};

export const register = catchAsync(async (req, res) => {
    const { name, email, password, number, role } = req.body;
    const userRole = role && ["user", "admin"].includes(role) ? role : "user";
    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
        name,
        email,
        password: hashedPassword,
        number,
        role: userRole,
    });

    sendToken(user, 201, res, "Registered successfully");
});

export const login = catchAsync(async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        throw new AppError("Please provide email and password", 400);
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user || !(await bcrypt.compare(password, user.password))) {
        throw new AppError("Invalid email or password", 401);
    }

    sendToken(user, 200, res, "Login successful");
});

export const getProfile = catchAsync(async (req, res) => {
    res.status(200).json({
        success: true,
        user: req.user,
    });
});

export const updateProfile = catchAsync(async (req, res) => {
    const { name, number, specialization, bio } = req.body;
    let profilePic = req.body.profilePic;

    if (req.file) {
        if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY) {
             throw new AppError("Cloudinary is not configured", 500);
        }

        const results = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                { folder: "appointy_profiles" },
                (error, result) => {
                    if (error) reject(error);
                    else resolve(result);
                }
            );
            uploadStream.end(req.file.buffer);
        });
        profilePic = results.secure_url;
    }

    const updateData = { name, number, specialization, bio };
    if (profilePic) updateData.profilePic = profilePic;

    const user = await User.findByIdAndUpdate(
        req.user._id,
        updateData,
        { new: true, runValidators: true }
    );

    res.status(200).json({
        success: true,
        message: "Profile updated successfully",
        user,
    });
});

export const logout = catchAsync(async (req, res) => {
    const options = { httpOnly: true, expires: new Date(0) };
    res.cookie("token", "", options);
    res.cookie("userToken", "", options);

    res.status(200).json({
        success: true,
        message: "Logged out successfully",
    });
});

import User from "../models/userSchema.js";
import { catchAsync, AppError } from "../middlewares/errorMiddleware.js";

export const getAllProviders = catchAsync(async (req, res) => {
    const providers = await User.find({ role: "admin" }).select("-password");
    res.status(200).json({
        success: true,
        data: providers,
    });
});

export const getProviderById = catchAsync(async (req, res) => {
    const { id } = req.params;
    const provider = await User.findOne({ _id: id, role: "admin" }).select("-password");
    if (!provider) throw new AppError("Provider not found", 404);
    res.status(200).json({
        success: true,
        data: provider,
    });
});

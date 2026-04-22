import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import adminRouter from './routes/adminRouter.js';
import userRoutes from "./routes/userRouter.js";
import availabilityRouter from "./routes/availabilityRouter.js";
import providerRouter from "./routes/providerRouter.js";
import bookingRouter from "./routes/bookingRouter.js";
import "./services/notificationService.js";
import { errorHandler } from "./middlewares/errorMiddleware.js";

const app = express();
app.set("etag", false);

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: process.env.ALLOWED_ORIGINS
        ? process.env.ALLOWED_ORIGINS.split(",").map(o => o.trim())
        : ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
}));


app.use("/api/auth", adminRouter);
app.use("/api/user", userRoutes);
app.use("/api/availability", availabilityRouter);
app.use("/api/providers", providerRouter);
app.use("/api/bookings", bookingRouter);

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Server is running perfectly",
    });
});

app.use(errorHandler);

export default app;
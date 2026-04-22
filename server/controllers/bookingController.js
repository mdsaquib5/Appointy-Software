import * as bookingService from "../services/bookingService.js";
import { catchAsync } from "../middlewares/errorMiddleware.js";
import Booking from "../models/bookingSchema.js";

export const getSlotAvailability = catchAsync(async (req, res) => {
    const { adminId, date } = req.query;
    if (!adminId || !date) return res.status(400).json({ success: false, message: "Missing params" });

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const bookings = await Booking.find({
        admin: adminId,
        selectedDate: { $gte: startOfDay, $lte: endOfDay },
        status: { $ne: "cancelled" }
    });

    const slotCounts = {};
    bookings.forEach(b => {
        const seatCount = b.seats || 1;
        slotCounts[b.selectedSlot] = (slotCounts[b.selectedSlot] || 0) + seatCount;
    });

    res.status(200).json({ success: true, data: slotCounts });
});

export const createBooking = catchAsync(async (req, res) => {
    const booking = await bookingService.processBooking(req.body, req.user);
    res.status(201).json({
        success: true,
        message: "Booking confirmed successfully",
        data: booking
    });
});

export const getAdminBookings = catchAsync(async (req, res) => {
    const appointments = await bookingService.getAdminAppointments(req.user._id);
    res.status(200).json({
        success: true,
        data: appointments
    });
});

export const getAdminStats = catchAsync(async (req, res) => {
    const stats = await bookingService.getDashboardStats(req.user._id);
    res.status(200).json({
        success: true,
        data: stats
    });
});

export const getUserBookings = catchAsync(async (req, res) => {
    const bookings = await Booking.find({ user: req.user._id })
        .populate("admin", "name profilePic specialization")
        .sort({ selectedDate: -1 });
    res.status(200).json({ success: true, data: bookings });
});

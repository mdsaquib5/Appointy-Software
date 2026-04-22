import mongoose from "mongoose";
import Booking from "../models/bookingSchema.js";
import Availability from "../models/availabilitySchema.js";
import { AppError } from "../middlewares/errorMiddleware.js";
import eventBus from "../utils/eventBus.js";

export const validateAvailability = async (adminId, date, slotTime, requestedSeats) => {
    const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'long' }).toLowerCase();
    const availability = await Availability.findOne({ admin: adminId });
    if (!availability) throw new AppError("Provider availability not found", 404);
    
    const dayData = availability.days.find(d => d.day === dayName);
    if (!dayData || !dayData.isWorking) throw new AppError("Provider is not working on this day", 400);
    
    const slotData = dayData.slots.find(s => s.time === slotTime);
    if (!slotData) throw new AppError("Slot not found", 404);
    if (!slotData.isActive) throw new AppError("This slot is currently inactive", 400);

    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const bookings = await Booking.find({
        admin: adminId,
        selectedDate: { $gte: startOfDay, $lte: endOfDay },
        selectedSlot: slotTime,
        status: { $ne: "cancelled" }
    });

    const occupiedSeats = bookings.reduce((sum, b) => sum + (b.seats || 1), 0);
    const availableSeats = slotData.maxSeats - occupiedSeats;

    if (requestedSeats > availableSeats) {
        throw new AppError(`Only ${availableSeats} seat(s) remaining for this slot.`, 400);
    }

    return {
        slotData,
        totalAmount: slotData.price * requestedSeats
    };
};

export const processBooking = async (bookingData, user) => {
    const { adminId, selectedDate, selectedSlot, seats, userName, userEmail, purpose } = bookingData;
    const requestedSeats = Number(seats) || 1;
    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const { totalAmount } = await validateAvailability(adminId, selectedDate, selectedSlot, requestedSeats);

        const [booking] = await Booking.create([{
            admin: adminId,
            user: user._id,
            userName,
            userEmail,
            selectedDate,
            selectedSlot,
            purpose,
            seats: requestedSeats,
            totalAmount,
            status: "confirmed"
        }], { session });

        await session.commitTransaction();
        session.endSession();
        eventBus.emit("bookingCreated", booking.toObject());
        return booking;
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

export const getAdminAppointments = async (adminId) => {
    return await Booking.find({ admin: adminId })
        .populate("user", "name email profilePic")
        .sort({ selectedDate: -1, selectedSlot: 1 });
};

export const getDashboardStats = async (adminId) => {
    const totalBookings = await Booking.countDocuments({ admin: adminId });
    const totalClients = await Booking.distinct("userEmail", { admin: adminId });
    const totalPlatformUsers = await mongoose.model("User").countDocuments({ role: "user" });
    
    const recentBookings = await Booking.find({ admin: adminId })
        .sort({ createdAt: -1 })
        .limit(5);

    return {
        totalBookings,
        totalClients: totalClients.length,
        totalPlatformUsers,
        recentBookings
    };
};

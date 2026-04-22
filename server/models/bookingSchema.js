import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
    {
        admin: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        userName: {
            type: String,
            required: true,
        },
        userEmail: {
            type: String,
            required: true,
        },
        selectedDate: {
            type: Date,
            required: true,
        },
        selectedSlot: {
            type: String,
            required: true,
        },
        purpose: {
            type: String,
            required: true,
        },
        status: {
            type: String,
            enum: ["pending", "confirmed", "cancelled", "completed"],
            default: "pending",
        },
        seats: {
            type: Number,
            required: true,
            default: 1,
            min: 1,
        },
        totalAmount: {
            type: Number,
            required: true,
            min: 0,
        },
        meetingLink: {
            type: String,
        },
    },
    { timestamps: true }
);

bookingSchema.index({ admin: 1, selectedDate: 1, selectedSlot: 1 });

export default mongoose.model("Booking", bookingSchema);

import mongoose from "mongoose";

const slotSchema = new mongoose.Schema(
    {
        time: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
            min: 0,
        },
        maxSeats: {
            type: Number,
            required: true,
            min: 1,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    { _id: true }
);

const daySchema = new mongoose.Schema(
    {
        day: {
            type: String,
            enum: [
                "monday",
                "tuesday",
                "wednesday",
                "thursday",
                "friday",
                "saturday",
                "sunday",
            ],
            required: true,
        },
        isWorking: {
            type: Boolean,
            default: false,
        },
        slots: [slotSchema],
    },
    { _id: false }
);

const availabilitySchema = new mongoose.Schema(
    {
        admin: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
        },
        days: {
            type: [daySchema],
            default: [],
        },
        timezone: {
            type: String,
            default: "Asia/Kolkata",
        },
    },
    { timestamps: true }
);

export default mongoose.model("Availability", availabilitySchema);
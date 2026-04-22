import Availability from "../models/availabilitySchema.js";
import { catchAsync, AppError } from "../middlewares/errorMiddleware.js";

const sortSlots = (slots) => slots.sort((a, b) => a.time.localeCompare(b.time));

export const getAvailability = catchAsync(async (req, res) => {
    const availability = await Availability.findOne({ admin: req.user._id });
    res.status(200).json({ success: true, availability });
});

export const getAvailabilityByAdminId = catchAsync(async (req, res) => {
    const { adminId } = req.params;
    const availability = await Availability.findOne({ admin: adminId });
    res.status(200).json({ success: true, availability });
});

export const upsertAvailability = catchAsync(async (req, res) => {
    const { days, timezone } = req.body;
    if (!Array.isArray(days)) throw new AppError("Days must be an array", 400);

    const availability = await Availability.findOneAndUpdate(
        { admin: req.user._id },
        { days, timezone },
        { new: true, upsert: true }
    );

    res.status(200).json({ success: true, availability });
});

export const addSlot = catchAsync(async (req, res) => {
    const { day, time, price, maxSeats } = req.body;
    
    let availability = await Availability.findOne({ admin: req.user._id });
    if (!availability) {
        availability = await Availability.create({ admin: req.user._id, days: [] });
    }

    let dayObj = availability.days.find(d => d.day === day);
    if (!dayObj) {
        availability.days.push({ day, slots: [], isWorking: true });
        dayObj = availability.days[availability.days.length - 1];
    }

    if (dayObj.slots.some(s => s.time === time)) throw new AppError("Slot time already exists", 400);

    dayObj.slots.push({ time, price, maxSeats });
    dayObj.slots = sortSlots(dayObj.slots);
    
    await availability.save();
    res.status(200).json({ success: true, message: "Slot added successfully", availability });
});

export const updateSlot = catchAsync(async (req, res) => {
    const { day, slotId, ...updates } = req.body;
    const availability = await Availability.findOne({ admin: req.user._id });
    const dayObj = availability?.days.find(d => d.day === day);
    
    const slot = dayObj?.slots.id(slotId);
    if (!slot) throw new AppError("Slot not found", 404);

    Object.assign(slot, updates);
    await availability.save();
    
    res.status(200).json({ success: true, message: "Slot updated", availability });
});

export const deleteSlot = catchAsync(async (req, res) => {
    const { day, slotId } = req.body;
    const availability = await Availability.findOne({ admin: req.user._id });
    const dayObj = availability?.days.find(d => d.day === day);

    if (dayObj) {
        dayObj.slots = dayObj.slots.filter(s => s._id.toString() !== slotId);
        await availability.save();
    }

    res.status(200).json({ success: true, message: "Slot deleted", availability });
});
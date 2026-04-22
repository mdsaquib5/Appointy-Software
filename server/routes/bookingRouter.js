import express from "express";
import { createBooking, getSlotAvailability, getAdminBookings, getAdminStats, getUserBookings } from "../controllers/bookingController.js";
import auth from "../middlewares/auth.js";

const router = express.Router();

router.get("/availability-count", getSlotAvailability);
router.post("/create", auth("user"), createBooking);
router.get("/user/all", auth("user"), getUserBookings);
router.get("/admin/all", auth("admin"), getAdminBookings);
router.get("/admin/stats", auth("admin"), getAdminStats);

export default router;

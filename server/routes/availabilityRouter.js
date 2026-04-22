import express from "express";
import auth from "../middlewares/auth.js";
import {
    upsertAvailability,
    addSlot,
    updateSlot,
    deleteSlot,
    getAvailability,
} from "../controllers/availabilityController.js";

const router = express.Router();

router.use(auth("admin"));

router.get("/", getAvailability);
router.post("/", upsertAvailability);

router.post("/slot", addSlot);
router.put("/slot", updateSlot);
router.delete("/slot", deleteSlot);

export default router;
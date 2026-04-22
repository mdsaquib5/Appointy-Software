import express from "express";
import { getAllProviders, getProviderById } from "../controllers/providerController.js";
import { getAvailabilityByAdminId } from "../controllers/availabilityController.js";

const router = express.Router();

router.get("/", getAllProviders);
router.get("/:id", getProviderById);
router.get("/:adminId/availability", getAvailabilityByAdminId);

export default router;

import { Router } from "express";
import {
  assignLicensePlate,
  verifyLicensePlate,
  verifyVin,
  revokeLicensePlate,
} from "./controllers/licensePlates.controller.js";

const router = Router();

// GET: check VIN
router.get("/verify-vin/:vin", verifyVin);

// GET: verify license plate
router.get("/verify-license-plate/:licensePlate", verifyLicensePlate);

// PUT: Assign next available license plate
router.put("/assign/:vin", assignLicensePlate);

// POST: Revoke license plate
router.post("/revoke/:vin", revokeLicensePlate);

export default router;

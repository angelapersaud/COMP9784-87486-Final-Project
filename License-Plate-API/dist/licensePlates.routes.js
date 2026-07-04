import { Router } from "express";
import { assignLicensePlate, verifyLicensePlate, verifyVin, revokeLicensePlate, } from "./controllers/licensePlates.controller.js";
const router = Router();
router.get("/verify-vin/:vin", verifyVin);
router.get("/verify-license-plate/:licensePlate", verifyLicensePlate);
router.put("/assign/:vin", assignLicensePlate);
router.post("/revoke/:vin", revokeLicensePlate);
export default router;
//# sourceMappingURL=licensePlates.routes.js.map
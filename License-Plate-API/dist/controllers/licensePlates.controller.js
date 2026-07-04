import { pool } from "../db/database.js";
import { isValidVIN, isValidLicensePlate } from "../utils/validators.js";
export async function verifyVin(req, res) {
    try {
        const vin = req.params.vin;
        if (!vin || typeof vin !== "string" || !isValidVIN(vin)) {
            return res.status(400).json({
                message: `VIN ${vin} is invalid.`,
            });
        }
        const [rows] = await pool.query("SELECT plate FROM LICENSE_PLATES WHERE vin = ?", [vin]);
        if (rows.length > 0) {
            return res.status(200).json({
                message: `VIN ${vin} is assigned to License Plate: ${rows[0].plate}.`,
            });
        }
        return res.status(200).json({
            message: `VIN: ${vin} is not assigned a License Plate.`,
        });
    }
    catch (error) {
        return res.status(503).json({
            message: "Service is unavailable, please try again.",
        });
    }
}
export async function verifyLicensePlate(req, res) {
    try {
        const licensePlate = req.params.licensePlate;
        if (!licensePlate ||
            typeof licensePlate !== "string" ||
            !isValidLicensePlate(licensePlate)) {
            return res.status(400).json({
                message: `License Plate: ${licensePlate} is invalid.`,
            });
        }
        const [rows] = await pool.query("SELECT vin FROM LICENSE_PLATES WHERE plate = ?", [licensePlate]);
        if (rows.length > 0 && rows[0].vin) {
            return res.status(200).json({
                message: `License Plate: ${licensePlate} is assigned to VIN: ${rows[0].vin}.`,
            });
        }
        return res.status(200).json({
            message: `License Plate: ${licensePlate} is not assigned a VIN.`,
        });
    }
    catch (error) {
        return res.status(503).json({
            message: "Service is unavailable, please try again.",
        });
    }
}
export async function assignLicensePlate(req, res) {
    try {
        const vin = req.params.vin;
        if (!vin || typeof vin !== "string" || !isValidVIN(vin)) {
            return res.status(400).json({
                message: `VIN: ${vin} is invalid.`,
            });
        }
        const [existing] = await pool.query("SELECT plate FROM LICENSE_PLATES WHERE vin = ?", [vin]);
        if (existing.length > 0 && existing[0].plate) {
            return res.status(409).json({
                message: `License Plate: ${existing[0].plate} is already assigned to VIN: ${vin}.`,
            });
        }
        const [available] = await pool.query("SELECT plate FROM LICENSE_PLATES WHERE vin IS NULL ORDER BY plate ASC LIMIT 1");
        if (available.length === 0) {
            return res.status(500).json({
                message: "No available license plates.",
            });
        }
        const nextPlate = available[0].plate;
        await pool.query("UPDATE LICENSE_PLATES SET vin = ? WHERE plate = ?", [
            vin,
            nextPlate,
        ]);
        return res.status(200).json({
            message: `License Plate: ${nextPlate} is assigned to VIN: ${vin}.`,
        });
    }
    catch (error) {
        console.error("DB ERROR:", error);
        return res.status(503).json({
            message: "Service is unavailable, please try again.",
        });
    }
}
export async function revokeLicensePlate(req, res) {
    try {
        const vin = req.params.vin;
        if (!vin || typeof vin !== "string" || !isValidVIN(vin)) {
            return res.status(400).json({
                message: `VIN: ${vin} is invalid.`,
            });
        }
        const [rows] = await pool.query("SELECT plate FROM LICENSE_PLATES WHERE vin = ?", [vin]);
        if (rows.length === 0) {
            return res.status(200).json({
                message: `VIN ${vin} is not assigned a license plate.`,
            });
        }
        const plate = rows[0].plate;
        await pool.query("UPDATE LICENSE_PLATES SET vin = NULL WHERE plate = ?", [
            plate,
        ]);
        return res.status(200).json({
            message: `License Plate: ${plate} is revoked for VIN: ${vin}.`,
        });
    }
    catch (error) {
        return res.status(503).json({
            message: "Service is unavailable, please try again.",
        });
    }
}
//# sourceMappingURL=licensePlates.controller.js.map
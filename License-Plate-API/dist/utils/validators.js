export function isValidVIN(vin) {
    if (vin.length !== 17)
        return false;
    if (!/^[A-Za-z0-9]+$/.test(vin))
        return false;
    if (/[IOQ]/i.test(vin))
        return false;
    return true;
}
export function isValidLicensePlate(plate) {
    return /^[A-Z]{4}[0-9]{3}$/.test(plate);
}
//# sourceMappingURL=validators.js.map
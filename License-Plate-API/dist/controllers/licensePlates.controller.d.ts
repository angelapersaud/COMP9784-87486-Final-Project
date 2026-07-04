import type { Request, Response } from "express";
export declare function verifyVin(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function verifyLicensePlate(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function assignLicensePlate(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function revokeLicensePlate(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=licensePlates.controller.d.ts.map
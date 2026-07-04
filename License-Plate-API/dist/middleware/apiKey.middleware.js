export function apiKey(req, res, next) {
    const key = req.headers["x-api-key"];
    if (!key || key !== process.env.API_KEY) {
        return res.status(401).json({
            message: "Invalid or missing API key.",
        });
    }
    next();
}
//# sourceMappingURL=apiKey.middleware.js.map
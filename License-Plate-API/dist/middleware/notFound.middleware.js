export function notFound(req, res) {
    res.status(404).json({
        message: `${req.originalUrl} does not exist.`,
    });
}
//# sourceMappingURL=notFound.middleware.js.map
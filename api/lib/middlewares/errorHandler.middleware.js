"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const errorHandler = (error, req, res, next) => {
    console.error(`[${new Date().toISOString()}] ${req.method} ${req.url}: `, error.message);
    const status = error.status || 500;
    res.status(status).json({
        error: status === 500 ? "Wewnętrzny błąd serwera." : error.message
    });
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=errorHandler.middleware.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.logRequest = void 0;
const logRequest = (request, response, next) => {
    console.log(`[${request.method} ${request.url} ${new Date().toISOString()}]`);
    next();
};
exports.logRequest = logRequest;
//# sourceMappingURL=logger.middleware.js.map
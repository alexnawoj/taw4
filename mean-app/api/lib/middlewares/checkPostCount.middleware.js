"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkPostCount = void 0;
const config_1 = require("../config");
const checkPostCount = (request, response, next) => {
    const { num } = request.params;
    const parsedValue = parseInt(num, 10);
    if (isNaN(parsedValue) || parsedValue >= config_1.config.supportedPostCount) {
        return response.status(400).send('Brak lub niepoprawna wartość!');
    }
    next();
};
exports.checkPostCount = checkPostCount;
//# sourceMappingURL=checkPostCount.middleware.js.map
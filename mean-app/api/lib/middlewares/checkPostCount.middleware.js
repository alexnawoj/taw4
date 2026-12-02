"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkPostCount = void 0;
const config_1 = require("../config");
const checkPostCount = (req, res, next) => {
    const { num } = req.params;
    if (num) {
        const parsedValue = parseInt(num, 10);
        if (!isFinite(parsedValue) || isNaN(parsedValue) || parsedValue >= config_1.config.supportedPostCount || parsedValue < 1)
            return res.status(400).send("Niepoprawna wartość!");
    }
    else
        return res.status(400).send("Brak wartości!");
    next();
};
exports.checkPostCount = checkPostCount;
//# sourceMappingURL=checkPostCount.middleware.js.map
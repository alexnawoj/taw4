"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkObjectId = void 0;
const mongoose_1 = require("mongoose");
const checkObjectId = (req, res, next) => {
    const { id } = req.params;
    if (!(0, mongoose_1.isObjectIdOrHexString)(id)) {
        return res.status(400).json({ error: 'Niepoprawny identyfikator!' });
    }
    next();
};
exports.checkObjectId = checkObjectId;
//# sourceMappingURL=checkObjectId.middleware.js.map
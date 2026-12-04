"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataSchema = void 0;
const mongoose_1 = require("mongoose");
exports.DataSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: [true, 'Tytuł jest wymagany'],
        trim: true,
        minlenght: [3, 'Tytuł misi mieć co najmniej 3 znaki'],
        maxlength: [100, 'Tytuł może mieć maksymalnie 100 znaków'],
        unique: true
    },
    text: { type: String, required: true, trim: true },
    image: { type: String, required: true, trum: true },
}, { timestamps: true });
exports.default = (0, mongoose_1.model)('Post-AN', exports.DataSchema);
//# sourceMappingURL=data.schema.js.map
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const path_1 = __importDefault(require("path"));
class IndexController {
    path = '/*';
    router = (0, express_1.Router)();
    constructor() {
        this.initializeRoutes();
    }
    initializeRoutes() {
        this.router.get(this.path, this.serveIndex);
    }
    serveIndex = async (request, response) => {
        response.sendFile(path_1.default.join(__dirname, '..', 'public', 'index.html'));
    };
}
exports.default = IndexController;
//# sourceMappingURL=IndexController.js.map
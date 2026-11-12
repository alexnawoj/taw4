"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_1 = require("./config");
class App {
    app;
    constructor(controllers) {
        this.app = (0, express_1.default)();
        this.initializeControllers(controllers);
    }
    initializeControllers(controllers) {
        controllers.forEach((controller) => {
            this.app.use('/', controller.router);
        });
    }
    listen() {
        this.app.listen(config_1.config.port, () => {
            console.log(`App listening on the port ${config_1.config.port}`);
        });
    }
}
exports.default = App;
//# sourceMappingURL=app.js.map
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_1 = require("./config");
const body_parser_1 = __importDefault(require("body-parser"));
const morgan_1 = __importDefault(require("morgan"));
class App {
    app;
    constructor(controllers) {
        this.app = (0, express_1.default)();
        this.app.use(express_1.default.json());
        this.initializeControllers(controllers);
        this.initializeMiddleware();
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
    initializeMiddleware() {
        this.app.use(body_parser_1.default.json());
        this.app.use((0, morgan_1.default)('dev'));
    }
}
exports.default = App;
//# sourceMappingURL=app.js.map
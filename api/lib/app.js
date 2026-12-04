"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_1 = require("./config");
const body_parser_1 = __importDefault(require("body-parser"));
const logger_middleware_1 = require("./middlewares/logger.middleware");
const mongoose_1 = __importDefault(require("mongoose"));
const errorHandler_middleware_1 = require("./middlewares/errorHandler.middleware");
class App {
    app;
    constructor(controllers) {
        this.app = (0, express_1.default)();
        this.app.use(express_1.default.json());
        this.initializeMiddleware();
        this.initializeControllers(controllers);
        this.initializeErrorHandling();
        this.connectToDatabase();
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
        this.app.use(logger_middleware_1.logRequest);
        // this.app.use(morgan('dev'));
    }
    initializeErrorHandling() {
        this.app.use(errorHandler_middleware_1.errorHandler);
    }
    async connectToDatabase() {
        try {
            await mongoose_1.default.connect(config_1.config.databaseUrl);
            console.log('Connection with database established');
        }
        catch (error) {
            console.error('Error connecting to MongoDB', error);
        }
        mongoose_1.default.connection.on('error', (error) => {
            console.error('MongoDb connection error', error);
        });
        mongoose_1.default.connection.on('disconnected', () => {
            console.log('MongoDB disconnected');
        });
        process.on('SIGINT', async () => {
            await mongoose_1.default.connection.close();
            console.log('MongoDB connection closed due to app termination');
            process.exit(0);
        });
        process.on('SIGTERM', async () => {
            await mongoose_1.default.connection.close();
            console.log('MongoDB connection closed due to app termination');
            process.exit(0);
        });
    }
}
exports.default = App;
//# sourceMappingURL=app.js.map
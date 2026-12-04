"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = void 0;
exports.connectToMongoDB = connectToMongoDB;
exports.disconnectFromMongoDB = disconnectFromMongoDB;
require("dotenv/config");
const mongodb_1 = require("mongodb");
exports.config = {
    port: process.env.PORT,
    supportedPostCount: 15,
    databaseUrl: process.env.MONGODB_URI || 'not established',
};
const client = new mongodb_1.MongoClient(process.env.MONGODB_URI || "not established");
async function connectToMongoDB() {
    try {
        await client.connect();
        console.log("You successfully connected to MongoDB!");
        return client;
    }
    catch (err) {
        console.dir(err);
    }
}
// Call this only when your application terminates
async function disconnectFromMongoDB() {
    await client.close();
}
connectToMongoDB();
//# sourceMappingURL=config.js.map
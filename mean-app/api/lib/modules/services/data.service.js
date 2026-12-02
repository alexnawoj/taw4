"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const data_schema_1 = __importDefault(require("../schemas/data.schema"));
class DataService {
    async createPost(postParams) {
        try {
            const dataModel = new data_schema_1.default(postParams);
            await dataModel.save();
        }
        catch (error) {
            console.error('Wystąpił błąd podczas tworzenia danych:', error);
            throw new Error('Wystąpił błąd podczas tworzenia danych');
        }
    }
    async query(query) {
        try {
            const result = await data_schema_1.default.find(query, { __v: 0 });
            return result;
        }
        catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }
    async deleteData(query) {
        try {
            await data_schema_1.default.deleteMany(query);
        }
        catch (error) {
            console.error('Wystąpił błąd podczas usuwania danych:', error);
            throw new Error('Wystąpił błąd podczas usuwania danych');
        }
    }
    async getById() {
        try {
            const result = await data_schema_1.default;
        }
        catch (error) {
            console.log('Post nie istnieje.');
        }
    }
    async getNPosts(num) {
        try {
            return await data_schema_1.default.find({}, { __v: 0 }).limit(num);
        }
        catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }
}
exports.default = DataService;
//# sourceMappingURL=data.service.js.map
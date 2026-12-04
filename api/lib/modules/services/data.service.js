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
            throw error;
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
    async deleteById(id) {
        try {
            const { deletedCount } = await data_schema_1.default.deleteOne({ _id: id });
            return deletedCount;
        }
        catch (error) {
            console.error('Wystąpił błąd podczas usuwania posta:', error);
            throw error;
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
    async getNPosts(num) {
        try {
            return await data_schema_1.default.find({}, { __v: 0 }).limit(num);
        }
        catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }
    async updateById(id, postParams) {
        try {
            return await data_schema_1.default.findByIdAndUpdate(id, postParams, {
                new: true,
                runValidators: true
            }).select('__v');
        }
        catch (error) {
            console.error("Wystąpił błąd podczas aktualizacji danych.", error);
            throw new Error("Wystąpił błąd podczas aktualizacji danych.");
        }
    }
    async getPaginated(page, limit, sortField, sortOrder) {
        try {
            const [items, total] = await Promise.all([
                data_schema_1.default.find({}, { __v: 0 })
                    .sort({ [sortField]: sortOrder })
                    .skip((page - 1) * limit)
                    .limit(limit),
                data_schema_1.default.countDocuments()
            ]);
            return { items, page, limit, total, totalPages: Math.ceil(total / limit) };
        }
        catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }
    async search(phrase) {
        try {
            const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(escaped, 'i');
            return await data_schema_1.default.find({ $or: [{ title: regex }, { text: regex }] }, { __v: 0 }).sort({ createdAt: -1 });
        }
        catch (error) {
            throw new Error(`Query failed ${error}`);
        }
    }
    getStats() {
        try {
            return data_schema_1.default.aggregate([
                { $group: {
                        _id: null,
                        count: { $sum: 1 },
                        oldest: { $min: '$createdAt' },
                        newest: { $max: '$createdAt' }
                    } }
            ]);
        }
        catch (error) {
            throw new Error(`Query failed: ${error}`);
        }
    }
}
exports.default = DataService;
//# sourceMappingURL=data.service.js.map
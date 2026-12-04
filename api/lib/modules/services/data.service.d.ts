import { IData, Query } from "../models/data.model";
declare class DataService {
    createPost(postParams: IData): Promise<void>;
    query(query: Query<number | string | boolean>): Promise<(import("mongoose").Document<unknown, {}, IData> & IData & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    deleteById(id: string): Promise<number>;
    deleteData(query: Query<number | string | boolean>): Promise<void>;
    getNPosts(num: number): Promise<(import("mongoose").Document<unknown, {}, IData> & IData & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    updateById(id: string, postParams: Partial<IData>): Promise<(import("mongoose").Document<unknown, {}, IData> & IData & {
        _id: import("mongoose").Types.ObjectId;
    }) | null>;
    getPaginated(page: number, limit: number, sortField: string, sortOrder: 1 | -1): Promise<{
        items: (import("mongoose").Document<unknown, {}, IData> & IData & {
            _id: import("mongoose").Types.ObjectId;
        })[];
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    }>;
    search(phrase: string): Promise<(import("mongoose").Document<unknown, {}, IData> & IData & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    getStats(): import("mongoose").Aggregate<any[]>;
}
export default DataService;
//# sourceMappingURL=data.service.d.ts.map
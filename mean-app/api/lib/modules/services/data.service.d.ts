import { IData, Query } from "../models/data.model";
declare class DataService {
    createPost(postParams: IData): Promise<void>;
    query(query: Query<number | string | boolean>): Promise<(import("mongoose").Document<unknown, {}, IData> & IData & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    deleteData(query: Query<number | string | boolean>): Promise<void>;
    getById(): Promise<void>;
    getNPosts(num: number): Promise<(import("mongoose").Document<unknown, {}, IData> & IData & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
}
export default DataService;
//# sourceMappingURL=data.service.d.ts.map
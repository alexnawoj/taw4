import 'dotenv/config';
import { MongoClient } from 'mongodb';
export declare const config: {
    port: string | undefined;
    supportedPostCount: number;
    databaseUrl: string;
};
export declare function connectToMongoDB(): Promise<MongoClient | undefined>;
export declare function disconnectFromMongoDB(): Promise<void>;
//# sourceMappingURL=config.d.ts.map
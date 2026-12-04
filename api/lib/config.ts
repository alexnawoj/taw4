import 'dotenv/config'
import { MongoClient } from 'mongodb';

export const config = {
  port: process.env.PORT,
  supportedPostCount: 15,
  databaseUrl: process.env.MONGODB_URI || 'not established',
};

const client = new MongoClient(process.env.MONGODB_URI || "not established");
export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}
// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}

connectToMongoDB();


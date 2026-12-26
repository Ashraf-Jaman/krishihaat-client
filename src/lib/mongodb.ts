import { MongoClient, type Db } from "mongodb";

const FALLBACK_BUILD_URI = "mongodb://127.0.0.1:27017/krishihaat";

const globalForMongo = globalThis as unknown as {
  __krishihaatMongoClient?: MongoClient;
};

function getMongoUri(): string {
  const uri = process.env.MONGODB_URI?.trim();
  if (uri) return uri;
  return FALLBACK_BUILD_URI;
}

export const mongoClient: MongoClient =
  globalForMongo.__krishihaatMongoClient ?? new MongoClient(getMongoUri());

if (process.env.NODE_ENV !== "production") {
  globalForMongo.__krishihaatMongoClient = mongoClient;
}

export function getMongoDb(): Db {
  const dbName = process.env.MONGODB_DB_NAME?.trim() || "krishihaat";
  return mongoClient.db(dbName);
}

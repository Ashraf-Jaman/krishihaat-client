import { MongoClient } from "mongodb";

const FALLBACK_BUILD_URI = "mongodb://127.0.0.1:27017/krishihaat";

function getMongoUri(): string {
  const uri = process.env.MONGODB_URI?.trim();
  if (uri) return uri;
  if (process.env.NODE_ENV === "production") {
    console.error(
      "[mongodb] MONGODB_URI is missing in production. Set it in the Vercel project environment variables (Production and Preview) and redeploy. Falling back to localhost will fail on Vercel."
    );
  }
  return FALLBACK_BUILD_URI;
}

function getMongoDbName(): string {
  return process.env.MONGODB_DB_NAME?.trim() || "krishihaat";
}

export function createMongoDbClient(): {
  client: MongoClient;
  dbName: string;
} {
  return {
    client: new MongoClient(getMongoUri(), {
      serverSelectionTimeoutMS: 10_000,
      connectTimeoutMS: 10_000,
    }),
    dbName: getMongoDbName(),
  };
}

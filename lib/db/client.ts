import { IProductInput } from "@/types";
import { MongoClient, ServerApiVersion } from "mongodb";
import { Document } from "mongoose";


if (!process.env.MONGODB_URI) {
  throw new Error('Invalid/Missing environment variable: "MONGODB_URI"');
}


const uri = process.env.MONGODB_URI;


const options = {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
};


let client: MongoClient;


const globalWithMongo = global as typeof globalThis & {
  _mongoClient?: MongoClient;
};


if (!globalWithMongo._mongoClient) {
  globalWithMongo._mongoClient = new MongoClient(uri, options);
}


client = globalWithMongo._mongoClient;


export default client;


export interface IProduct extends Document, IProductInput {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
  videos: string[];
}
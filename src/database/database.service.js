import { MongoClient, ServerApiVersion } from "mongodb";
import { config } from "dotenv";

config();

const DB_USER = process.env.DB_USER;
const DB_PASS = process.env.DB_PASS;
const DB_CLUSTER = process.env.DB_CLUSTER;

const uri = `mongodb+srv://${DB_USER}:${DB_PASS}@${DB_CLUSTER}/?retryWrites=true`;

class DatabaseService {
  constructor() {
    this.client = new MongoClient(uri, {
      serverApi: ServerApiVersion.v1,
    });
  }

  async getAll() {
    await this.client.connect();

    const database = await this.client.db("default");
    const videos = database.collection("videos");

    const docs = await videos
      .find()
      .sort({ id: 1 })
      .project({ _id: 0 })
      .toArray();

    await this.client.close();

    return docs;
  }

  async appendVideos(videos) {
    await this.client.connect();

    const database = await this.client.db("default");
    const videosCol = database.collection("videos");

    await videosCol.insertMany(videos);

    await this.client.close();
  }
}

export const databaseService = new DatabaseService();

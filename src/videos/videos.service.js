import { config } from "dotenv";
import { databaseService } from "../database/database.service.js";

config();

class VideosService {
  constructor() {
    this.api_key = process.env.YOUTUBE_API;
  }

  async findMany(query) {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&key=${this.api_key}&type=video&q=` +
        query,
    );

    const data = await res.json();

    const parsedData = data?.items?.length
      ? data.items
          .filter((one) => one.id.kind === "youtube#video")
          .map((one) => ({
            title: one?.snippet?.title ?? "",
            description: one?.snippet?.description ?? "",
            publishedAt: one?.snippet?.publishedAt ?? "",
            id: one?.id?.videoId ?? "",
          }))
      : [];

    await databaseService.appendVideos(parsedData);

    return parsedData;
  }

  async getAll() {
    return await databaseService.getAll();
  }

  async clearDatabase() {
    return databaseService.dropVideos();
  }
}

export const videosService = new VideosService();

import express from "express";
import videosController from "./videos/videos.controller.js";
import { config } from "dotenv";
import { databaseService } from "./database/database.service.js";

config();

const PORT = process.env.PORT ?? 3000;
const app = express();

app.use("/videos", videosController);

app.get("", (_, res) => {
  const data = databaseService.getAll();

  res.status(200).send(data);
});

app.listen(PORT, () => {
  console.log(`server running on port ${PORT}`);
});

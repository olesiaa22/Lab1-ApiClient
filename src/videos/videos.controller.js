import express from "express";
import { videosService } from "./videos.service.js";

const router = express.Router();

router.get("", async (req, res, next) => {
  const search = req.query.query; // get the 'query' field from url search params

  if (!search) {
    res.status(403).send({
      status: "Bad request",
      code: 403,
      message: "Please provide the search query",
    });
    next();
  }

  const data = await videosService.findMany(search);

  res.status(200).send(data);
  next();
});

router.get("/all", async (_, res) => {
  const data = await videosService.getAll();

  res.status(200).send(data);
});

export default router;

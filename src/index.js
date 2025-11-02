// import { config } from "dotenv";
//
// config();
//
// const API_KEY = process.env.YOUTUBE_API ?? "";
//
// if (!API_KEY) {
//     console.warn("Api key not provided!");
//
//     return ;
// }
//
// const query = "snippet";
//
// const res = await fetch(
//     `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&key=${API_KEY}&q=` +
//     query
// );
//
// const data = await res.json();
//
// console.log(data);
import * as express from 'express'

const PORT = process.env.PORT ?? 3000

const app = express()

app.listen( PORT, () => {
    console.log(`server running on port ${PORT}`)
})




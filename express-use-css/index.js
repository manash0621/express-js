import express from "express";
import path from "path";
import { absPath } from "./config/path.js";

const app = express();

// const absPath = path.resolve("view");
const publicPath = path.resolve("public");
console.log(publicPath);
app.use(express.static(publicPath))   // to render any static path from the public folder


app.get("/", (req, resp) => {
  // console.log(__dirname);      // we can't use __dirname or global constant when use ES

  // console.log(absPath);
  //   const absPath = path.resolve("view/home.html");
  //   resp.sendFile(absPath);
  resp.sendFile(absPath + "/home.html");
});

app.get("/login", (req, resp) => {
  resp.sendFile(absPath + "/login.html");
});

app.get("/about", (req, resp) => {
  resp.sendFile(absPath + "/about.html");
});

// app.use used in middleware and to any fallback
app.use((req, resp) => {
  resp.status(404).sendFile(absPath + "/404.html");
  // resp.status(404).send("page not found")
});
app.listen(3000);

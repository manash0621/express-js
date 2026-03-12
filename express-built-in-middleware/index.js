import express from "express";
import path from "path";
const app = express();

app.use(express.urlencoded({ extended: true }));    // bilt-in-MW to get data from URL
app.use(express.static('public'))   // built-in-MW to load static files

app.get("/", (req, resp) => {
  const filePath = path.resolve("view/home.html");
  resp.sendFile(filePath);
});

app.get("/login", (req, resp) => {
  resp.send(`
        <form action="/submit" method="post">
            <input type="text" placeholder="enter your email" name="email" />
            <input type="text" placeholder="enter your password" name="password" />
            <button>login</button>
        </form>
        `);
});

app.post("/submit", (req, resp) => {
  console.log("user login details are :", req.body);

  resp.send("submit page");
});

app.get("/users", (req, resp) => {
  resp.send("users page");
});

app.listen(3000);

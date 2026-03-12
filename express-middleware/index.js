import express from 'express';

const app = express();

// function checkRoute(req, resp, next) {
//   console.log(req.url)
//   next()
// }

app.use((req, resp, next) => {
  console.log(req.url)
  next()
})
app.get("/", (req, resp) => {
  resp.send("home page")
})

app.get("/users", (req, resp) => {
  resp.send("users page")
})

app.get("/products", (req, resp) => {
  resp.send("products page")
})
app.listen(3200)
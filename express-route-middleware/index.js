import express from "express";
const app = express();

function checkAgeRouteMW(req, resp, next) {
  console.log(req.query);

  if (!req.query.age || req.query.age < 18) {
    resp.send("you are not allowed to use this website");
  } else {
    next();
  }
}
function checkURLRouteMW(req, resp, next) {
  console.log("this request URL is : " + req.url);

  next();
}

app.get("", (req, resp) => {
  resp.send("home page");
});

app.get("/login", checkURLRouteMW, (req, resp) => {
  resp.send("login page");
});

app.get("/users", checkAgeRouteMW, checkURLRouteMW, (req, resp) => {
  resp.send("users page");
});

app.get("/products", checkAgeRouteMW, checkURLRouteMW, (req, resp) => {
  resp.send("product page");
});

app.listen(3200);

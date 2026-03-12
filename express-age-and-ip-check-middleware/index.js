import express from "express";
const app = express();

// function ageCheck(req, resp, next) {
//   if (!req.query.age || req.query.age < 18) {
//     resp.send('Alert!, you can not access this page')
//   } else {
//     next()
//   }
// }

// app.use(ageCheck)

function ipCheck(req, resp, next) {
  const ip = req.socket.remoteAddress;
  console.log(ip);
  if (ip.includes("10.10.2.175")) {
    resp.send("Alert!, you can not access this page");
  } else {
    next();
  }
}
app.use(ipCheck);

app.get("/", (req, resp) => {
  resp.send("home page");
});

app.get("/login", (req, resp) => {
  resp.send("login page");
});

app.get("/admin", (req, resp) => {
  resp.send("admin page");
});

app.listen(3000);

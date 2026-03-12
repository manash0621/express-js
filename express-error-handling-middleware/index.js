import express from 'express'
const app = express()

app.get("", (req, resp) => {
    resp.send('home page')
})

app.get("/users", (req, resp) => {
    resp.send1('users page')
})

app.get("/error", (req, resp) => {
    const error = new Error("")
    error.status=404
    next(error)
})

// function errorHandling(error, req, resp, next) {
//     resp.status(error.status || 500).send("try after sometime")
// }

app.use((error, req, resp, next) => {
    resp.status(error.status || 500).send("try after sometime")
})

app.listen(3000)
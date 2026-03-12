const express = require('express')
const app = express()

app.get("",(req, resp)=>{
    resp.send("<h1>Basic express example</h1>")
})
app.get("/about",(req, resp)=>{
    resp.send("<h1>Basic express example-about path</h1>")
})
app.get("/contact",(req, resp)=>{
    resp.send("<h1>Basic express example-contact path</h1>")
})

app.listen(3200)
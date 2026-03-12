const express = require('express')
const app = express()   // to call the express function we have to use express(), we can also use const express = require('express')()

// console.log(app);
app.get("",(req, resp)=>{
    resp.send("<h1>Home page</h1>")
})
app.get("/about",(req, resp)=>{
    resp.send("<h1>About page</h1>")
})

// express found the first route only
// app.get("",(req, resp)=>{
//     resp.send("<h1>Home page 2</h1>")
// })

app.listen(3400)


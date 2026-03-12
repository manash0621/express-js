import express from 'express'
const app = express()

app.set('view engine', 'ejs')       // to set template engine to ejs

app.get("", (req, resp) => {
    resp.render('home',{name: 'Manashjyoti', designation: 'Software Develoepr'})
})
app.listen(3200)
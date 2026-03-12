// const express = require('express');         // vanilla syntax

import express from 'express';          // ES(ECMAScript) syntax
import home, { contact } from './pages/home.js';
import about from './pages/about.js';

//  if we want to use ES i.i ECMAScript instead of vanillaJS we have to change "type" in package.json file

const app = express();

app.get("", (req, resp) => {
    resp.send(home())
})
app.get("/about", (req, resp) => {
    resp.send(about())
})
app.get("/contact", (req, resp) => {
    resp.send(contact())
})
app.listen(3400);
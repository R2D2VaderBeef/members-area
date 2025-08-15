require('dotenv').config({quiet: true});
const express = require("express");
const session = require("express-session");
const app = express();
const expressWs = require('express-ws')(app);

let sessionOptions = {
    secret: process.env.COOKIESECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: true
    }
}

app.listen(process.env.PORT || 80, () => {
    console.log("Listening on port " + (process.env.PORT || 80));
})

app.use(session(sessionOptions));
app.use(express.json());
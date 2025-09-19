const express = require('express');
const app = express();
let mongoose = require('mongoose');
let config = require('dotenv').config();
const dotgit = require('dotgitignore')()
let routes = require('./routes.js');
const bodyParser = require('body-parser');


mongoose.connect(process.env.DBCONNECTION).then(()=>{
    console.log("Database connected");
}).catch((err)=>{
    console.log("error when connecting to database " + err);
});


// to recieve json data
express.json();

// set up middle ware for body parser
app.use(bodyParser.urlencoded());

// parse application/json
app.use(bodyParser.json());

// route
app.use('/', routes)


const port = 4000;

// creating server
app.listen(port, ()=>{
    console.log("Server is running " + port)
});
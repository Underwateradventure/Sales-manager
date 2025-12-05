const express = require('express');
const app = express();
let mongoose = require('mongoose');
let config = require('dotenv').config();
const dotgit = require('dotgitignore')()
let routes = require('./routes.js');
const bodyParser = require('body-parser');
const path = require('path');
const methodOverride = require('method-override')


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

//1 set view engine to ejs
app.set("view engine", "ejs");

//2Set the views directory (where your .ejs files will live)
app.set("views", path.join(__dirname, "views"));

//3Serve static files (CSS, JS, images, etc.)
app.use(express.static(path.join(__dirname, "public")));

// enable method override — look for _method in query or body
app.use(methodOverride("_method"));

// route
app.use('/', routes)


const port = 4000;

// creating server
app.listen(port, ()=>{
    console.log("Server is running " + port)
});
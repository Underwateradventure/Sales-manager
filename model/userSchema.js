const mongoose = require('mongoose');

// creating user schema
let userSchema = mongoose.Schema({
    id : mongoose.Schema.Types.ObjectId,
    fullName : String,
    userName : String,
    email : String,
    department : String
});

// creating model
let userModel = mongoose.model('User', userSchema);

module.exports = userModel ;
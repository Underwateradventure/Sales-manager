const mongoose = require('mongoose');


// mongoose Schema
let stockSchema = mongoose.Schema({
    id : mongoose.Schema.Types.ObjectId,
    title : String,
    description : String,
    cost : Number,
    quantity : Number,
    createdAt : {type : Date, default : Date.now()},

    // linking stockSchema with userSchema
    user : {
        ref : 'User',
        type : mongoose.Schema.Types.ObjectId,
        required : true
    }
});

// establish a mongoose schema
let stockModel = mongoose.model('Stock', stockSchema);
module.exports = stockModel

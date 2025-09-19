let mongoose = require('mongoose');


// mongoose schema
let customerSchema = mongoose.Schema({
    id : mongoose.Schema.Types.ObjectId,
    name : String,
    ageBracket : String,
    location : String,
    occupation : String,
    productPatronised : String,
    mobileNumber : String,
    createdAt : {type:Date, default:Date.now()},

    user : {
        ref : 'User',
        type : mongoose.Schema.Types.ObjectId,
        required : true
    }
});

// establish mongoose schema
let customerModel = mongoose.model('customer', customerSchema);
module.exports = customerModel ;
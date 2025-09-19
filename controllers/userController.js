let mongoose = require('mongoose');
let userModel = require('../model/userSchema');


// post user
module.exports = postUser = (req, res)=>{
    // get data from frontend
    let {fullName, userName, email, department} = req.body;

    // syncing data to database
    let record = new userModel({
        fullName,
        userName,
        email,
        department
    });
    // saving record
    record.save().then(()=>{
        res.send("User posted");
    }).catch((err)=>{
        res.send("There has been an error in posting user")
    })
}

// getting all users
module.exports = getUsers = (req, res)=>{
    userModel.find({}).then((data)=>{
        res.send(data)
    })
    .catch((err)=>{
        res.send("error in getting all user's info")
    })
}

// getting one user
module.exports = getUser = (req, res)=>{
    // route parameter
    let id = req.params.id;

    // get data from database
    userModel.findById(id).then((data)=>{
        res.send(data);
    })
    .catch((error)=>{
        res.send("error in getting user's info")
     });
}

// delete a user
module.exports = deleteUser = (req, res)=>{
    let{id} = req.body;
    userModel.findByIdAndDelete(id)
    .then((data)=>{
        res.send("user deleted from database")
    }).catch((error)=>{
        res.send("error in deleting user");
    });
}

// edit user info
module.exports = editInfo = (req, res)=>{
    let{id, fullName, department} = req.body
    // query database
    userModel.findByIdAndUpdate(id, {
        fullName,
        department
    })
    .then((data)=>{
        console.log(data);
        res.send("info edited")
    })
    .catch((err)=>{
        res.send("error in editing info")
    });
}
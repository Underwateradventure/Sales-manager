let customerSchema = require('../model/customerSchema');
const customerModel = require("../model/customerSchema");

module.exports = postCustomer = (req, res)=>{
    // destructuring
    let{name, ageBracket, location, occupation, productPatronised, mobileNumber} = req.body ;
   
    let record = customerModel({
        name,
        ageBracket,
        location,
        occupation,
        productPatronised,
        mobileNumber,
        
        user : '68c867ba7e30ea0181ddac8d'
    });

    record.save().then(()=>{
        res.send("new customer user");
    }).catch((err)=>{
        console.log("There has been an error in adding new user" + err);
    })
}

// get customer info
module.exports = getCustomer = (req, res)=>{
    let id = req.params.id;

    // data from database
    customerModel.findById(id).then((data)=>{
        res.send(data);
    })
    .catch((error)=>{
        res.send("error in getting customer")
     });
}

// get all customers
module.exports = getCustomers = (req, res)=>{
     customerModel.find({}).populate('user').then((data)=>{
        res.send(data)
    })
    .catch((err)=>{
        res.send("error in getting all customers")
    })
}

// delete customer
module.exports = deleteCustomer = (req, res)=>{
    let{id} = req.body;
    customerModel.findByIdAndDelete(id)
    .then((data)=>{
        res.send("customer deleted")
    }).catch((error)=>{
        res.send("error in deleting customer");
    });
}

// edit customer info
module.exports = editCustomer = (req, res)=>{
    let{id, ageBracket,location, occupation, productPatronised} = req.body
    // query database
    customerModel.findByIdAndUpdate(id, {
        ageBracket,
        location,
        occupation,
        productPatronised
    })
    .then((data)=>{
        //console.log(data);
        res.send("info edited")
    })
    .catch((err)=>{
        res.send("error in editing info")
    });
}
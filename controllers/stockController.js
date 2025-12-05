let stockSchema = require('../model/stockSchema');
const stockModel = require("../model/stockSchema");


module.exports = testing = (req, res)=>{
    res.send("Products in stock.")
}

//get post product
module.exports = getPostProduct = (req,res) =>{
    res.render('post-product');
}

// post a product in stock
module.exports = postProduct = (req, res)=>{
    // destructuring
    let {title, description, quantity, cost} = req.body ;

    console.log(title + description + quantity + cost) ;

// sync the record into database
let record = new stockModel({
    title : title,
    description,
    quantity,
    cost,

    user : '68c865477e30ea0181ddac85'
});
// save the record
record.save().then(()=>{
    res.redirect('/stocks');
}).catch((error)=>{
    console.log(error);
});
}

// deletes a product
module.exports = obselete = (req, res)=>{
    let{id} = req.body;
    stockModel.findByIdAndDelete(id)
    .then((data)=>{
        //res.send("product off the shelves")
        res.redirect("/stocks");
    }).catch((error)=>{
        console.log("error in deleting data");
        res.send("error in deleting data");
    });
}

module.exports = editPostForm = (req, res) =>{
    
    //query database to fetch the record to be edited
let{id} = req.params;
    stockModel.findById(id)
    .then((data)=>{
        //res.send("product off the shelves")
        res.render("edit-page", {data});
    }).catch((error)=>{
        console.log("error in updating data");
        res.send("error in updating data");
    });
}

// edits a product's information
module.exports = edit = (req, res)=>{
    let{id, description, title, quantity, cost} = req.body ;
    //query database
    stockModel.findByIdAndUpdate(id, {
        title,
        description,
        quantity,
        cost
    })
    .then((data)=>{
        console.log(data);
        res.send("product edited");
    })
    .catch((error)=>{
        res.send("error in editing")
    });
}

// gets all stock from database
module.exports = allStock = (req, res)=>{
    stockModel.find({}).populate('user').then((data)=>{
        res.render('stocks', {stocks : data});
    })
    .catch((error)=>{
        res.send("error in fetching whole stock")
    })
}

// gets one product from database
module.exports = oneProduct = (req, res)=>{
    // route parameter
    let id = req.params.id;

     //fetch data from database
     stockModel.findById(id).populate('user').then((data)=>{
        //res.send(data);
         res.render('aProduct', {data});
     })
     .catch((error)=>{
        res.send("error in fetching product")
     });
}
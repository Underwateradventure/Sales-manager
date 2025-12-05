

module.exports = home = (req, res)=>{
    let login = true;
    // query data
    let user = [
        {id:1, name:"sarah", location: "London"},
        {id:2, name:"lizzy", location: "Ibiza"},
        {id:3, name:"maria", location: "Nigeria"},
        {id:4, name:"sabrina", location: "LA"},
        {id:5, name:"laufey", location: "Iceland"}
    ];


    res.render('stocks', {data : user, login});
}

module.exports = about = (req, res)=>{
    let info = true;
    // query data
    let customer = [
        {id:1, age: 12, race: caucasian},
        {id:2, age: 15, race: american},
        {id:3, age: 21, race: south-african},
        {id:4, age: 43, race: british},
        {id:5, age: 23, race: swedish}
    ];

    res.render("stocks", {data : customer, info});
}
let express = require('express');
let router = express.Router();
let stockController = require('./controllers/stockController');
let userController = require('./controllers/userController');
let customerController = require('./controllers/customerController');


// stock routes
router.get('/test', testing);
router.post('/post-stock', postProduct);
router.delete('/delete-product', obselete);
router.put('/edit-product', edit);
router.get('/get-stocks', allStock);
router.get('/get-product/:id', oneProduct);


// user routes
router.post('/post-user', postUser);
router.get('/get-users', getUsers);
router.get('/get-user/:id', getUser);
router.delete('/delete-user', deleteUser);
router.put('/edit-info', editInfo);


// customer routes
router.post('/post-customer', postCustomer);
router.get('/get-customer/:id', getCustomer);
router.get('/get-customers', getCustomers);
router.delete('/delete-customer', deleteCustomer);
router.put('/edit-customer', editCustomer);


module.exports = router
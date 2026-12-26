const express = require('express');
const { index, products, add_products } = require('../controller/product');
const router = express.Router();

// Define your routes using router instead of app
// router.get('/my-route', (req, res) => {
//     res.send('Hello from the modular route!');
// });

router.get("/",index)
router.get("/products",products)
router.post("/add.product",add_products)

module.exports = router;
const { Router } = require('express')

const { productModel } = require('../models/product');
const { userModel } = require('../models/user');
const { userMiddleware } = require('../middlewares/userMiddleware');

const router = Router();

router.get("/shop", async function(req, res){
    const products = await productModel.find({});
    res.json({
        products
    });
})

module.exports = {
    router
}
const { Router } = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { ownerModel } = require('../models/owner');
const { productModel } = require('../models/product');
const { JWT_OWNER_SECRET } = require('../config/config');
const { ownerMiddleware } = require('../middlewares/ownerMiddleware');

const ownerRouter = Router();

ownerRouter.post("/signup", async (req, res) => {
    const { email, full_Name, password, picture } = req.body;

    const hashedPassword = await bcrypt.hash(password, 5);

    await ownerModel.create({
        email,
        full_Name,
        password: hashedPassword,
        picture
    })

    res.status(201).json({
        msg: 'SignUp Successfull'
    })
})

ownerRouter.post("/signin", async (req, res) => {
    const { email, password } = req.body;

    const user = await ownerModel.findOne({
        email: email
    })

    if (!user) {
        res.json({
            msg: 'User is not availabale'
        });
        return;
    }

    const passwordmatch = await bcrypt.compare(password, user.password);

    if (passwordmatch) {
        const token = jwt.sign({
            id: user._id
        }, JWT_OWNER_SECRET)
        res.json({
            token: token
        })
    } else {
        res.json({
            msg: 'Invalid login credentials'
        })
    }
})

ownerRouter.get("/products", ownerMiddleware, async function(req, res){
    const ownerId = req.ownerId;

    const products = await productModel.find({
        ownerId
    })

    res.json({
        products
    })
})

ownerRouter.delete("/product/:id", ownerMiddleware, async function(req, res){
    const ownerId = req.ownerId;

    const productId = req.params.id;

    const deleteProduct = await productModel.findOneAndDelete({
        ownerId: ownerId,
        _id: productId
    })

    if (!deleteProduct) {
        return res.status(404).json({ msg: "Product not found or you are not authorized" });
    }

    res.json({
        msg: 'Delete Successfull',
        deleteProduct
    })
})


module.exports = {
    ownerRouter
}
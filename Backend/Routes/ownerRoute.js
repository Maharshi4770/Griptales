const { Router } = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { ownerModel } = require('../models/owner');
const { productModel } = require('../models/product');
const { JWT_OWNER_SECRET } = require('../config/config');
const { ownerMiddleware } = require('../middlewares/ownerMiddleware');

const ownerRouter = Router();

ownerRouter.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Check if user already exists
    const existingUser = await ownerModel.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        msg: "Email already registered. Please login."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await ownerModel.create({
      email,
      password: hashedPassword
    });

    const token = jwt.sign(
      { id: user._id },
      JWT_OWNER_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      token,
      msg: "User created successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      msg: "Server error"
    });
  }
});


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
const { Router } = require('express')
const bcrypt = require('bcrypt');

const userRouter = Router();
const { userMiddleware } = require('../middlewares/userMiddleware');
const { userModel } = require('../models/user');
const { productModel } = require('../models/product');
const { orderModel } = require('../models/order');
const jwt = require('jsonwebtoken');
const { JWT_USER_SECRET } = require('../config/config');

userRouter.post("/signup", async function (req, res) {
    const { email, fullName, password, contact } = req.body;

    const existingUser = await userModel.findOne({
        email
    })

    if (existingUser) {
        res.status(409).json({
            msg: 'User already existing with this email'
        })
        return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await userModel.create({
        email,
        password: hashedPassword,
        fullName,
        contact
    })

    res.status(200).json({
        msg: 'SignUp SuccessFul'
    })
})


userRouter.post("/signin", async function (req, res) {
  const { email, password } = req.body;

  const user = await userModel.findOne({ email }) ;

  if (!user) {
    return res.status(404).json({
      msg: "User not available"
    });
  }

  const passwordMatch = await bcrypt.compare(password, user.password);

  if (!passwordMatch) {
    return res.status(401).json({
      msg: "Invalid login credentials"
    });
  }

  const token = jwt.sign(
    { id: user._id },
    JWT_USER_SECRET
  );

  res.status(200).json({
    msg: "Login successful",
    token,
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email
    }
  });
});

userRouter.post("/logout", function (req, res) {
  // JWT logout is handled on frontend
  res.status(200).json({
    msg: "Logout successful"
  });
});


userRouter.post("/cart/:productId", userMiddleware, async (req, res) => {
  try {
    const userId = req.userId;
    const productId = req.params.productId;

    const user = await userModel.findById(userId);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    const cartItem = user.cart.find(
      item => item.productId.toString() === productId
    );

    if (cartItem) {
      cartItem.quantity += 1;
    } else {
      user.cart.push({ productId, quantity: 1 });
    }

    await user.save();

    res.json({
      msg: "Cart updated successfully",
      cart: user.cart
    });
  } catch (err) {
    console.error("ADD TO CART ERROR 👉", err);
    res.status(500).json({ msg: "Internal server error" });
  }
});


userRouter.get("/cart", userMiddleware, async (req, res) => {
    const userId = req.userId;

    const user = await userModel
        .findById(userId)
        .populate("cart.productId");

    if (!user) {
        res.status(404).json({
            msg: 'User not found'
        })
    }

    if (user.cart.length === 0) {
        return res.json({
            msg: "Cart is empty",
            cart: []
        });
    }

    res.json({
        cart: user.cart
    });
})


userRouter.delete("/cart/:productId", userMiddleware, async (req, res) => {
    const userId = req.userId;
    const productId = req.params.productId;

    const user = await userModel.findById(userId);

    if (!user) {
        return res.status(404).json({ msg: "User not found" });
    }

    const cartItem = user.cart.find(
        item => item.productId.toString() === productId
    );

    if (!cartItem) {
        return res.status(404).json({
            msg: "Product not found in cart"
        });
    }

    if (cartItem.quantity > 1) {
        cartItem.quantity -= 1;
    } else {
        user.cart = user.cart.filter(
            item => item.productId.toString() !== productId
        );
    }

    await user.save();

    res.json({
        msg: "Cart updated",
        cart: user.cart
    });

})

userRouter.post("/order", userMiddleware, async (req, res) => {
    try {
        const userId = req.userId;

        const { address, paymentMethod } = req.body;

        const user = await userModel
            .findById(userId)
            .populate("cart.productId");

        if (!user) {
            return res.status(404).json({
                msg: 'User not found'
            });
        }

        if (user.cart.length === 0) {
            return res.status(400).json({
                msg: 'Cart is empty'
            })
        }

        let totalMRP = 0;
        let totalDiscount = 0;

        const items = user.cart.map(item => {
            const product = item.productId;

            if (!product) {
        throw new Error("Product in cart no longer exists");
    }

            const itemMRP = product.price * item.quantity;
            const itemDiscount = (product.discount || 0) * item.quantity;

            totalMRP += itemMRP;
            totalDiscount += itemDiscount;

            return {
                productId: product._id,
                quantity: item.quantity,
                priceAtPurchase: product.price,
                discountAtPurchase: product.discount || 0
            };
        });

        // 3️⃣ Extra charges
        const platformFee = 20;
        const shippingFee = totalMRP > 1000 ? 0 : 50;

        const finalAmount =
            totalMRP - totalDiscount + platformFee + shippingFee;

        // 4️⃣ Create order
        const order = await orderModel.create({
            userId,
            items,
            totalMRP,
            totalDiscount,
            platformFee,
            shippingFee,
            finalAmount,
            address,
            paymentMethod
        });

        // 5️⃣ Save order reference & clear cart
        user.orders.push(order._id);
        user.cart = [];
        await user.save();

        res.status(201).json({
            msg: "Order placed successfully",
            order
        });

    } catch (error) {
    console.error("ORDER ERROR 👉", error);
    res.status(500).json({
        msg: error.message
    });
}
})


userRouter.get("/orders", userMiddleware, async (req, res) => {
    try {
        const userId = req.userId;

        const orders = await orderModel
            .find({ userId })
            .populate("items.productId")
            .sort({ createdAt: -1 });

        if (!orders || orders.length === 0) {
            return res.status(200).json({
                msg: "No orders found",
                orders: []
            });
        }

        res.status(200).json({
            msg: "Orders fetched successfully",
            orders
        });

    } catch (error) {
        console.error("GET ORDERS ERROR:", error);
        res.status(500).json({
            msg: "Failed to fetch orders"
        });
    }
});


module.exports = {
    userRouter
}
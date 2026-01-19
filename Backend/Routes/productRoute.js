const { Router } = require('express');

const productRouter = Router();
const { upload } = require('../config/multer-config');
const { productModel } = require('../models/product');
const { ownerMiddleware } = require('../middlewares/ownerMiddleware')

productRouter.post("/create", ownerMiddleware, upload.single("image"), async (req, res) => {
    if (!req.file) {
      return res.status(400).json({
        msg: "Image is required"
      });
    }

    const ownerId = req.ownerId;
    const { name, price, discount, bgColor, panelColor, textColor } = req.body;

    const product = await productModel.create({
      ownerId: ownerId,
      image: req.file.buffer,
      name,
      price: Number(price),
      discount: Number(discount),
      bgColor,
      textColor,
      panelColor
    });

    res.json({
      msg: "Product created",
      product,
      productId: product._id,
      
    });
  }
);


productRouter.get("/discount", async function(req, res){
    const products = await productModel.find({
        discount: { $gt: 0}
    })

    res.json({
        products
    })
})

productRouter.put("/:id", ownerMiddleware, upload.single("image"), async (req, res) => {
    const ownerId = req.ownerId;
    const productId = req.params.id;
    const { name, price, discount, bgColor, panelColor, textColor } = req.body;

    const updateData = {
        name,
        price,
        discount,
        bgColor,
        textColor,
        panelColor,
    };

    if (req.file) {
        updateData.image = req.file.buffer;
    }

    await productModel.findOneAndUpdate(
      { _id: productId, ownerId: ownerId },
      updateData
    );

    res.json({ msg: 'Update Successful' });
});

productRouter.get("/:id", ownerMiddleware, async (req, res) => {
  const ownerId = req.ownerId;
  const productId = req.params.id;

  const product = await productModel.findOne({
    _id: productId,
    ownerId: ownerId,
  });

  if (!product) {
    return res.status(404).json({
      msg: "Product not found or not authorized",
    });
  }

  res.json({ product });
});



productRouter.delete("/:id", ownerMiddleware, async function(req, res){
    const ownerId = req.ownerId;
    const productId = req.params.id;

    const deleteProduct = await productModel.findByIdAndDelete({
      ownerId: ownerId,
      _id: productId
    })

    if(!deleteProduct){
       return res.status(404).json({
            msg: "Product not found or not authorized"
        });
    }

    res.json({
        msg: "Product deleted successfully"
    });
})


module.exports = {
    productRouter
}
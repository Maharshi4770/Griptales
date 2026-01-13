const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;

const orderSchema = new Schema({
  userId: {
    type: ObjectId,
    ref: "user",
    required: true
  },

  items: [
    {
      productId: {
        type: ObjectId,
        ref: "product",
        required: true
      },
      quantity: {
        type: Number,
        required: true,
        min: 1
      },
      priceAtPurchase: {
        type: Number,
        required: true
      },
      discountAtPurchase: {
        type: Number,
        default: 0
      }
    }
  ],

  totalMRP: {
    type: Number,
    required: true
  },

  totalDiscount: {
    type: Number,
    required: true
  },

  platformFee: {
    type: Number,
    default: 0
  },

  shippingFee: {
    type: Number,
    default: 0
  },

  finalAmount: {
    type: Number,
    required: true
  },

  paymentMethod: {
    type: String,
    enum: ["COD", "CARD", "UPI"],
    default: "COD"
  },

  status: {
    type: String,
    enum: ["PLACED", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"],
    default: "PLACED"
  },

  address: {
    type: String,
    required: true
  }
}, { timestamps: true });

const orderModel = mongoose.model("order", orderSchema);

module.exports = {
  orderModel
};
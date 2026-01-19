const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;

const userScehma = new Schema({
    email: {
        type: String,
        unique: true,
        require: true
    },
    fullName: {type: String,
        require: true},
    password: String,
    cart: [
        {
            productId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "product",
                required: true
            },
            quantity: {
                type: Number,
                default: 1,
                min: 1
            }
        }
    ],
    orders: [{
        type: ObjectId,
        ref: "order"
    }],
    contact: Number,
    picture: String
})

const userModel = mongoose.model("user", userScehma);

module.exports = {
    userModel
}
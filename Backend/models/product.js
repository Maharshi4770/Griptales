const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;

const productSchema = new Schema({
    ownerId: ObjectId,
    image: Buffer ,
    name: String,
    price: Number,
    discount: {
        type: Number,
        default: 0
    },
    bgColor: String,
    panelColor: String,
    textColor: String
})

const productModel = mongoose.model("product",productSchema);

module.exports = {
    productModel
}
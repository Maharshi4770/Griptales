const mongoose = require('mongoose');
const { email, boolean } = require('zod');
const Schema = mongoose.Schema;
// const ObjectId = mongoose.Types.ObjectId;

const ownerScehma = new Schema({
    email: String,
    full_Name: String,
    password: String,
    gstin: String,
    picture: String
})

const ownerModel = mongoose.model("owner",ownerScehma);

module.exports = {
    ownerModel
}


// const ownerScehma = new Schema({
//     email: String,
//     full_Name: String,
//     password: String,
//     products: {
//         type: Array,
//         default: []
//     },
//     gstin: String,
//     picture: String
// })
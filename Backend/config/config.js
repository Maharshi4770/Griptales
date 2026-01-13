// const mongoose = require('mongoose');

// mongoose
// .connect(process.env.MONGO_URL)
// .then(function(){
//     console.log("Connected");
    
// })
// .catch(function(err){
//     console.log(err);
    
// })

// module.exports = mongoose.connect;


const JWT_OWNER_SECRET= process.env.JWT_OWNER_SECRET
const JWT_USER_SECRET= process.env.JWT_USER_SECRET

module.exports = {
    JWT_OWNER_SECRET,
    JWT_USER_SECRET
}
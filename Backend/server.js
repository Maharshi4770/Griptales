require('dotenv').config();

const express = require('express');
const { default: mongoose } = require('mongoose');


const app = express();
const dbgr = require('debug')("development: server")

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
const { ownerRouter } =require('./Routes/ownerRoute');
const { productRouter } = require('./Routes/productRoute');
const { router } = require('./Routes');
const { userRouter } = require('./Routes/userRoute');


app.use("/owner", ownerRouter);
app.use("/user", userRouter);
app.use("/product",productRouter);
app.use("/",router)


async function main(){
    await mongoose.connect(process.env.MONGO_URL);
    app.listen(3000);
    dbgr("connected");
}

main();
require('dotenv').config();

const express = require('express');
const { default: mongoose } = require('mongoose');
const cors = require('cors');


const app = express();
const dbgr = require('debug')("development: server")

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "token"],
  credentials: true
}));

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
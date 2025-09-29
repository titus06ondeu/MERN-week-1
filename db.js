//connecton to mongoDB file
const mongoose = require('mongoose') //commonjs Module - default
require('dotenv').config();

async function connectDB(){
    await mongoose.connect(process.env.MONGODBATLAS_URI);
    console.log("connected to mongoDB");
}

module.exports ={connectDB, mongoose};
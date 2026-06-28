const mongoose = require('mongoose')
const connectDB = async () => {
await mongoose.connect("mongodb://admin:admin123@localhost:27017",{
    dbName:"myApp"
})
        console.log("MongoDB connected successfully");

}
module.exports = connectDB;
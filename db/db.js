const mongoose = require("mongoose")

exports.dbconnect = async()=>{
    try {
        await mongoose.connect(process.env.MONGODB_CONNECTION)
        console.log("mongo atlas connected 😊")
    } catch (error) {
        console.log(error)
    }
}